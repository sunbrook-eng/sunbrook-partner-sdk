package main

import (
	"encoding/json"
	"flag"
	"fmt"
	"log"
	"net/http"

	"github.com/sunbrook-eng/sunbrook-partner-sdk/examples/asn856-weights-go/services/edi"
)

const ServerVersion = "4.9.0"

type shipmentRequest struct {
	ShipmentID string                   `json:"shipment_id"`
	PartnerID  string                   `json:"partner_id"`
	Pallets    []edi.PalletWeightRecord `json:"pallets"`
}

func main() {
	listenAddr := flag.String("listen", ":8080", "HTTP listen address")
	flag.Parse()
	cfg := edi.DefaultFormatterConfig()
	mux := http.NewServeMux()
	mux.HandleFunc("/healthz", func(w http.ResponseWriter, _ *http.Request) {
		w.WriteHeader(http.StatusOK)
		_, _ = fmt.Fprintf(w, "ok version=%s\n", ServerVersion)
	})
	mux.HandleFunc("/v1/edi/asn856/weights", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		var req shipmentRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}
		sum, err := edi.FormatShipmentWeights(req.ShipmentID, req.PartnerID, req.Pallets, cfg)
		if err != nil {
			http.Error(w, err.Error(), http.StatusUnprocessableEntity)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(sum)
	})
	log.Printf("retailer-edi example %s listening on %s", ServerVersion, *listenAddr)
	log.Fatal(http.ListenAndServe(*listenAddr, mux))
}
