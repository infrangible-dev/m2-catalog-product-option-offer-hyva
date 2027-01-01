# Infrangible Catalog Product Option Offer Hyvä

Shows the offers for combinations of custom options in stores with a Hyvä theme, like
[Catalog Product Option Offer](https://www.infrangible.dev/modules/catalog-product-option-offer) in Luma.

## Features

- The offers above the custom options on the product page. The price contains the offer instead of its options.
- Options whose value is part of a selected offer are locked.
- The offers of an item in the cart with their price, and further offers to add.

## How it works

The offers, their pages in the admin, the cart and the orders are in the base module. This module replaces its templates,
and adds the script and the styles. It works with the CSP version of the theme, too.

## Configuration

The offers are entered in the admin, see the base module.

## Requirements

- Magento Open Source or Adobe Commerce 2.4.6 or newer
- PHP 8.1 or newer
- Hyvä Theme 1.3.11 or newer
- `infrangible/m2-catalog-product-option-offer` 2.0

## Installation

```bash
composer require infrangible/m2-catalog-product-option-offer-hyva
bin/magento module:enable Infrangible_CatalogProductOptionOfferHyva
bin/magento setup:upgrade
```

In production mode, also run `bin/magento setup:di:compile` and `bin/magento setup:static-content:deploy`.

Generate the styles of the Hyvä theme again afterwards (`bin/magento hyva:config:generate`, then `npm run build` in the
folder `web/tailwind` of the theme).

## License

Infrangible Catalog Product Option Offer Hyvä is licensed under the MIT License - see the LICENSE file for details.
