# asn856-weights-go

Go reference for the pallet weight rules Sunbrook uses on outbound ASN 856s (`MEA*PD` gross/net/tare
and the `TD1*PLT` shipment total). Several 3PL partners build the retailer 856 for Sunbrook loads
themselves and asked for code they could diff their own output against.

The `services/edi` package is the weight formatter from the retailer-edi server's 4.9 line, trimmed to
the weight and unit code. `cmd/retailer-edi` wraps it in a single HTTP endpoint so you can post a
shipment and look at the segments.

```sh
cd examples/asn856-weights-go
go test ./...
go run ./cmd/retailer-edi --listen :8089
curl -s localhost:8089/v1/edi/asn856/weights -d @testdata/kroger-one-pallet.json
```

Or with Docker: `docker compose up --build`.

## Rules this example follows

- Kilograms from the scale are converted to pounds with the NIST factor and rounded half-up to hundredths.
- Gross is formatted from the kilogram sum of net and tare.
- `MEA*PD*N` is sent only to partners whose profile asks for net weight; `MEA*PD*T` only when tare is required.
- Pallets over 4,400 lb or under 20 lb gross are rejected.

The TypeScript equivalent for parsing these segments lives in `@sunbrook/edi-kit` (`packages/edi-kit/src/asn856.ts`).
