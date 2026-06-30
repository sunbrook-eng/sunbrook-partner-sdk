package edi

import (
	"errors"
	"fmt"
	"math"
	"sort"
	"strings"
)

// PalletWeightRecord is one weighed pallet; weights are scale readings in kilograms.
type PalletWeightRecord struct {
	SSCC18       string  `json:"sscc18"`
	PartnerID    string  `json:"partner_id"`
	CaseCount    int     `json:"case_count"`
	NetWeightKg  float64 `json:"net_weight_kg"`
	TareWeightKg float64 `json:"tare_weight_kg"`
	PalletType   string  `json:"pallet_type"`
}

// FormattedPalletWeight holds the converted weights and MEA segments for one pallet.
type FormattedPalletWeight struct {
	SSCC18      string
	UnitCode    string
	NetWeight   float64
	TareWeight  float64
	GrossWeight float64
	MEASegments []string
}

// ShipmentWeightSummary aggregates pallet weights across one ASN 856 shipment.
type ShipmentWeightSummary struct {
	ShipmentID    string                  `json:"shipment_id"`
	PartnerID     string                  `json:"partner_id"`
	UnitCode      string                  `json:"unit"`
	PalletCount   int                     `json:"pallet_count"`
	TotalCases    int                     `json:"total_cases"`
	TotalGross    float64                 `json:"total_gross"`
	Pallets       []FormattedPalletWeight `json:"pallets"`
	EnvelopeLines []string                `json:"segments"`
}

// FormatterConfig controls delimiters and pallet weight limits.
type FormatterConfig struct {
	ElementSeparator  string
	SegmentTerminator string
	IncludeTare       bool
	MaxPalletGrossLbs float64
	MinPalletGrossLbs float64
}

// DefaultFormatterConfig returns the defaults the 4.9 server shipped with.
func DefaultFormatterConfig() FormatterConfig {
	return FormatterConfig{ElementSeparator: "*", SegmentTerminator: "~", IncludeTare: true, MaxPalletGrossLbs: 4400, MinPalletGrossLbs: 20}
}

const nistPoundsPerKilogram = 2.20462262185

func convertKgToPounds(kg float64) float64 {
	if kg <= 0 || math.IsNaN(kg) || math.IsInf(kg, 0) {
		return 0
	}
	return math.Floor(kg*nistPoundsPerKilogram*100.0+0.5+1e-9) / 100.0
}

// PalletTareCatalog maps pallet types to nominal tare weights in kilograms.
var PalletTareCatalog = map[string]float64{
	"CHEP_48X40":      27.22,
	"PECO_48X40":      28.12,
	"WHITEWOOD_48X40": 21.77,
}

func resolveTareKg(rec PalletWeightRecord) (float64, error) {
	if rec.TareWeightKg > 0 {
		return rec.TareWeightKg, nil
	}
	if tare, ok := PalletTareCatalog[strings.ToUpper(strings.TrimSpace(rec.PalletType))]; ok {
		return tare, nil
	}
	return 0, fmt.Errorf("missing tare weight and unknown pallet type %q", rec.PalletType)
}

// FormatMEASegment builds one MEA*PD segment.
func FormatMEASegment(cfg FormatterConfig, qualifier string, value float64, unitCode string) string {
	sep, term := cfg.ElementSeparator, cfg.SegmentTerminator
	return fmt.Sprintf("MEA%sPD%s%s%s%.2f%s%s%s", sep, sep, qualifier, sep, value, sep, NormalizeUnitCode(unitCode), term)
}

// FormatPalletWeight converts one pallet's kilogram readings into MEA segments.
func FormatPalletWeight(rec PalletWeightRecord, cfg FormatterConfig) (FormattedPalletWeight, error) {
	if rec.NetWeightKg <= 0 || rec.TareWeightKg < 0 {
		return FormattedPalletWeight{}, errors.New("net weight must be positive and tare non-negative")
	}
	if rec.CaseCount <= 0 {
		return FormattedPalletWeight{}, fmt.Errorf("pallet %s has non-positive case count %d", rec.SSCC18, rec.CaseCount)
	}
	profile := LookupPartnerProfile(rec.PartnerID)
	tareKg, err := resolveTareKg(rec)
	if err != nil {
		return FormattedPalletWeight{}, err
	}
	net := convertKgToPounds(rec.NetWeightKg)
	tare := convertKgToPounds(tareKg)
	gross := convertKgToPounds(rec.NetWeightKg + tareKg)
	if gross > cfg.MaxPalletGrossLbs || gross < cfg.MinPalletGrossLbs {
		return FormattedPalletWeight{}, fmt.Errorf("pallet %s gross %.2f LB outside [%.2f, %.2f]", rec.SSCC18, gross, cfg.MinPalletGrossLbs, cfg.MaxPalletGrossLbs)
	}
	segs := []string{FormatMEASegment(cfg, "G", gross, "LB")}
	if profile.IncludeNetWeight {
		segs = append(segs, FormatMEASegment(cfg, "N", net, "LB"))
	}
	if cfg.IncludeTare && profile.RequireTare {
		segs = append(segs, FormatMEASegment(cfg, "T", tare, "LB"))
	}
	return FormattedPalletWeight{SSCC18: rec.SSCC18, UnitCode: "LB", NetWeight: net, TareWeight: tare, GrossWeight: gross, MEASegments: segs}, nil
}

// FormatShipmentWeights formats every pallet of a shipment in SSCC order and builds the envelope lines.
func FormatShipmentWeights(shipmentID, partnerID string, records []PalletWeightRecord, cfg FormatterConfig) (ShipmentWeightSummary, error) {
	if strings.TrimSpace(shipmentID) == "" {
		return ShipmentWeightSummary{}, errors.New("shipmentID is required")
	}
	if len(records) == 0 {
		return ShipmentWeightSummary{}, fmt.Errorf("shipment %s contains no pallets", shipmentID)
	}
	recs := append([]PalletWeightRecord(nil), records...)
	sort.Slice(recs, func(i, j int) bool { return recs[i].SSCC18 < recs[j].SSCC18 })
	profile := LookupPartnerProfile(partnerID)
	sum := ShipmentWeightSummary{ShipmentID: shipmentID, PartnerID: profile.PartnerID, UnitCode: "LB"}
	for _, rec := range recs {
		if rec.PartnerID == "" {
			rec.PartnerID = partnerID
		}
		p, err := FormatPalletWeight(rec, cfg)
		if err != nil {
			return ShipmentWeightSummary{}, fmt.Errorf("pallet %s: %w", rec.SSCC18, err)
		}
		sum.Pallets = append(sum.Pallets, p)
		sum.PalletCount++
		sum.TotalCases += rec.CaseCount
		sum.TotalGross = math.Round((sum.TotalGross+p.GrossWeight)*100.0) / 100.0
	}
	sep, term := cfg.ElementSeparator, cfg.SegmentTerminator
	lines := []string{
		fmt.Sprintf("BSN%s00%s%s%s", sep, sep, shipmentID, term),
		fmt.Sprintf("TD1%sPLT%s%d%s%s%sG%s%.2f%sLB%s", sep, sep, sum.PalletCount, sep, sep, sep, sep, sum.TotalGross, sep, term),
	}
	for i, p := range sum.Pallets {
		lines = append(lines, fmt.Sprintf("HL%s%d%s1%sT%s", sep, i+2, sep, sep, term), fmt.Sprintf("MAN%sGM%s%s%s", sep, sep, p.SSCC18, term))
		lines = append(lines, p.MEASegments...)
	}
	lines = append(lines, fmt.Sprintf("CTT%s%d%s%d%s", sep, len(sum.Pallets), sep, sum.TotalCases, term))
	sum.EnvelopeLines = lines
	return sum, nil
}
