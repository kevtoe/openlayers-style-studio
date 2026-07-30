# Security

## Reporting a vulnerability

Please do not open a public issue for a suspected security vulnerability. Use
GitHub's private vulnerability reporting for this repository.

Include the affected area, reproduction steps, likely impact and any suggested
mitigation. You should receive an acknowledgement within seven days.

## Data boundary

OpenLayers Style Studio has no application backend and asks for no credentials.
Imported GeoJSON and SVG files are processed in the browser. The base map loads
tiles from OpenStreetMap, so normal map requests are visible to that provider.

Treat imported files as untrusted. Do not use this experimental tool for
sensitive operational data without carrying out your own security review.
