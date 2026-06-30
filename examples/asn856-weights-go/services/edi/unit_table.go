package edi

import (
	"fmt"
	"strings"
)

// UnitSpec describes an X12 weight unit code used in ASN 856 MEA segments.
type UnitSpec struct {
	Code        string
	Description string
	Decimals    int
	MaxPerLoad  float64
}

var supportedUnits = map[string]UnitSpec{
	"LB": {Code: "LB", Description: "Avoirdupois Pound", Decimals: 2, MaxPerLoad: 4400.0},
	"KG": {Code: "KG", Description: "Kilogram", Decimals: 3, MaxPerLoad: 2000.0},
}

// RetailerWeightProfile holds the per-retailer weight segment preferences.
type RetailerWeightProfile struct {
	PartnerID        string
	TargetUnit       string
	RequireTare      bool
	IncludeNetWeight bool
}

var defaultPartnerProfiles = map[string]RetailerWeightProfile{
	"WHOLEFOODS": {PartnerID: "WHOLEFOODS", TargetUnit: "LB", RequireTare: true, IncludeNetWeight: true},
	"SPROUTS":    {PartnerID: "SPROUTS", TargetUnit: "LB", RequireTare: true, IncludeNetWeight: false},
	"KROGER":     {PartnerID: "KROGER", TargetUnit: "LB", RequireTare: true, IncludeNetWeight: true},
	"UNFI":       {PartnerID: "UNFI", TargetUnit: "LB", RequireTare: false, IncludeNetWeight: true},
}

// LookupUnit returns metadata for a supported X12 weight unit code.
func LookupUnit(code string) (UnitSpec, error) {
	spec, ok := supportedUnits[NormalizeUnitCode(code)]
	if !ok {
		return UnitSpec{}, fmt.Errorf("unsupported X12 weight unit %q", code)
	}
	return spec, nil
}

// NormalizeUnitCode upper-cases a unit code and defaults empty input to LB.
func NormalizeUnitCode(code string) string {
	norm := strings.ToUpper(strings.TrimSpace(code))
	if norm == "" {
		return "LB"
	}
	return norm
}

// LookupPartnerProfile returns the weight profile for a retailer ID, defaulting to LB with tare and net.
func LookupPartnerProfile(partnerID string) RetailerWeightProfile {
	key := strings.ToUpper(strings.TrimSpace(partnerID))
	if p, ok := defaultPartnerProfiles[key]; ok {
		return p
	}
	return RetailerWeightProfile{PartnerID: key, TargetUnit: "LB", RequireTare: true, IncludeNetWeight: true}
}
