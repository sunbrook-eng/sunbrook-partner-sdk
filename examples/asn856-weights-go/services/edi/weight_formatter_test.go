package edi

import (
	"math"
	"testing"
)

func TestConvertKgToPounds(t *testing.T) {
	if got := convertKgToPounds(500.0); math.Abs(got-1102.31) > 0.001 {
		t.Fatalf("convertKgToPounds(500) = %.2f", got)
	}
}

func TestFormatShipmentWeightsKroger(t *testing.T) {
	sum, err := FormatShipmentWeights("SHP-EXAMPLE-0001", "KROGER", []PalletWeightRecord{
		{SSCC18: "001081234500000028", CaseCount: 48, NetWeightKg: 500.0, TareWeightKg: 27.22, PalletType: "CHEP_48X40"},
	}, DefaultFormatterConfig())
	if err != nil {
		t.Fatal(err)
	}
	if sum.PalletCount != 1 || len(sum.Pallets[0].MEASegments) != 3 {
		t.Fatalf("unexpected summary: %+v", sum)
	}
	if sum.EnvelopeLines[len(sum.EnvelopeLines)-1] != "CTT*1*48~" {
		t.Fatalf("CTT = %q", sum.EnvelopeLines[len(sum.EnvelopeLines)-1])
	}
}

func TestRejectsOverweightPallet(t *testing.T) {
	_, err := FormatPalletWeight(PalletWeightRecord{SSCC18: "001081234500000028", PartnerID: "UNFI", CaseCount: 10, NetWeightKg: 2100, TareWeightKg: 25}, DefaultFormatterConfig())
	if err == nil {
		t.Fatal("expected overweight pallet to be rejected")
	}
}
