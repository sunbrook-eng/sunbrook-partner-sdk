# Client-Certificate Fullchain & CA Bundle Guide

## Fullchain Ordering

When presenting a client-certificate to Sunbrook B2B mTLS endpoints, concatenate your leaf certificate first followed by each issuing intermediate certificate:

```bash
cat client-leaf.pem issuing-intermediate.pem > client-fullchain.pem
```

Do not include the self-signed root CA inside `client-fullchain.pem`; the remote gateway already pins its trusted roots.

## Custom CA Bundles

If your egress runs behind an internal inspection appliance or private sandbox gateway, append your internal CA to `tls.rootCertificates` rather than replacing the full array so public Sunbrook endpoints continue to validate.

## Quick Verification Before Deployment

```bash
openssl verify -CAfile ca-bundle.pem -untrusted issuing-intermediate.pem client-leaf.pem
```

Always run this check before deploying an updated client-certificate bundle. If `openssl verify` fails locally, fix the PEM chain before rolling it out.
