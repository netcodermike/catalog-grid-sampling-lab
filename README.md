# Catalog Grid Sampling Lab

Compare random and stratified samples on a synthetic grid and see how sampling choices affect an estimate.

[Open the browser app](https://surfingcoder.com/apps/catalog-grid-sampling-lab/)

![Capture of the running app](docs/demo.webp)

The 12 × 12 population is fully known in this exercise. A simple random draw samples unique cells across the full grid. Stratified sampling draws the same count from each of twelve equally sized regions.

Choose **Compare 100 draws** to compare root mean squared error across 100 deterministic seeds starting at the one you entered. Errors measure the distance from the known population mean. At a full 144-cell census both methods have zero error.

## Run and verify

Run `python -m http.server 8000` from this directory and open [localhost:8000](http://localhost:8000/). No JavaScript dependencies or accounts are required.

Run `node --test` with Node.js 22 or newer to verify the model.
