# EDI-856 Party Loops (`N1`) & Pack Dimensions (`PO4`)

## `N1` Party Loop Mapping

Every Sunbrook EDI-856 ship notice carries at least two `N1` loops at the Shipment (`S`) level:

- `N1*SF` (Ship From): distribution center name in `N102`, qualifier `UL` in `N103`, and 13-digit GLN in `N104`.
- `N1*ST` (Ship To): receiving warehouse name in `N102`, qualifier `UL` in `N103`, and 13-digit GLN in `N104`.
- Optional `N1*BY` (Buying Party) appears on cross-dock shipments where the recipient DC differs from the buying entity.

## `PO4` Pack & Inner-Pack Ratios

At the Item (`I`) level, `PO4` records case pack geometry:

```text
LIN*1*UP*081234520103~
SN1**18*CA~
PO4*12*16*OZ***4.8*LB***1*3~
```

- `PO401`: inner units per case (`12`).
- `PO402` / `PO403`: net unit size and UOM (`16` `OZ`).
- `PO406` / `PO407`: gross case weight and UOM (`4.8` `LB`). Omit both if weight is not populated; leaving `PO406` blank while sending `PO407` triggers validation warnings.
