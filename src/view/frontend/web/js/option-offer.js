/**
 * Adds the prices of the selected offers on the product page, and removes the prices of their options.
 *
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */
(function () {
    'use strict';

    const wrapper = document.querySelector('#product-options-wrapper'),
        data = document.querySelector('[data-option-offers]'),
        config = data ? JSON.parse(data.dataset.optionOffers) : {},
        offers = data ? Array.from(data.querySelectorAll('input[data-offer-id]')) : [];
    let isStarted = false;

    if (!wrapper || !data) {
        return;
    }

    /**
     * Returns the options of the selected offers, and whether their value is part of the offer.
     *
     * @return {Object}
     */
    function getIncludedOptions() {
        const included = {};

        offers.filter((offer) => offer.checked).forEach(function (offer) {
            Object.entries(config[offer.dataset.offerId].options).forEach(function ([optionId, value]) {
                included[optionId] = included[optionId] || value !== null;
            });
        });

        return included;
    }

    /**
     * Locks the options with a value of a selected offer, and unlocks those of the other offers.
     */
    function updateOptions() {
        const included = getIncludedOptions();

        Object.values(config).flatMap((offer) => Object.keys(offer.options)).forEach(function (optionId) {
            wrapper.querySelectorAll('[name^="options[' + optionId + ']"]').forEach(function (field) {
                if (included[optionId]) {
                    field.dataset.offer = 'true';
                    field.disabled = true;
                } else if (field.dataset.offer) {
                    delete field.dataset.offer;
                    field.disabled = false;
                }
            });
        });
    }

    /**
     * Tells the price block which offers are selected.
     */
    function sendOffers() {
        offers.forEach(function (offer) {
            window.dispatchEvent(new CustomEvent('update-custom-option-active', {
                detail: {customOptionId: offer.id, active: offer.checked}
            }));
        });
    }

    document.addEventListener('infrangible:option-prices', function (event) {
        const {prices, isBase} = event.detail,
            included = getIncludedOptions();

        Object.keys(prices).forEach(function (key) {
            if (included[key.split('_')[0]] !== undefined) {
                prices[key] = 0;
            }
        });
        offers.forEach(function (offer) {
            const offerPrices = config[offer.dataset.offerId].prices;

            prices[offer.id] = offerPrices[isBase ? 'basePrice' : data.dataset.priceType].amount;
        });

        // the price block listens as soon as Hyvä sends the prices for the first time
        if (!isStarted) {
            isStarted = true;
            queueMicrotask(sendOffers);
        }
    });
    data.addEventListener('change', function () {
        updateOptions();
        document.dispatchEvent(new CustomEvent('infrangible:option-prices-refresh'));
        sendOffers();
    });
    updateOptions();
}());
