FROM golang:1.22-alpine AS builder
WORKDIR /src
COPY go.mod ./
COPY services ./services
COPY cmd ./cmd
RUN CGO_ENABLED=0 go build -o /out/retailer-edi ./cmd/retailer-edi

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=builder /out/retailer-edi /retailer-edi
ENTRYPOINT ["/retailer-edi"]
