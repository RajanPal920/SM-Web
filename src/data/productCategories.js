// Separate Product Category -> Material & Grade Mapping for SM Metal Impex

export const allMaterialSlugs = [
    "stainless-steel",
    "carbon-steel",
    "alloy-steel",
    "duplex-super-duplex",
    "monel",
    "nickel",
    "inconel",
    "copper",
    "titanium",
];

// Product-to-Material mapping for all 10 existing products (all 9 materials)
export const productMaterialMap = {
    "rods-bar": {
        materials: allMaterialSlugs,
        gradesByMaterial: {
            "stainless-steel": ["ss-304", "ss-304l", "ss-310", "ss-316", "ss-316l", "ss-410"],
        },
    },
    "buttweld-fittings": {
        materials: allMaterialSlugs,
        gradesByMaterial: {
            "stainless-steel": ["ss-304", "ss-304l", "ss-310", "ss-316", "ss-316l", "ss-410"],
        },
    },
    "pipes-tubes": {
        materials: allMaterialSlugs,
        gradesByMaterial: {
            "stainless-steel": ["ss-304", "ss-304l", "ss-310", "ss-316", "ss-316l", "ss-410"],
        },
    },
    "wire": {
        materials: allMaterialSlugs,
        gradesByMaterial: {
            "stainless-steel": ["ss-304", "ss-304l", "ss-316", "ss-316l"],
        },
    },
    "sheets-plates-coil": {
        materials: allMaterialSlugs,
        gradesByMaterial: {
            "stainless-steel": ["ss-304", "ss-304l", "ss-310", "ss-316", "ss-316l", "ss-410"],
        },
    },
    "flanges": {
        materials: allMaterialSlugs,
        gradesByMaterial: {
            "stainless-steel": ["ss-304", "ss-304l", "ss-310", "ss-316", "ss-316l", "ss-410"],
        },
    },
    "forged-fittings": {
        materials: allMaterialSlugs,
        gradesByMaterial: {
            "stainless-steel": ["ss-304", "ss-304l", "ss-316", "ss-316l"],
        },
    },
    "valves": {
        materials: allMaterialSlugs,
        gradesByMaterial: {
            "stainless-steel": ["ss-304", "ss-304l", "ss-316", "ss-316l"],
        },
    },
    "angles-channel-flats": {
        materials: allMaterialSlugs,
        gradesByMaterial: {
            "stainless-steel": ["ss-304", "ss-304l", "ss-316", "ss-316l"],
        },
    },
    "fastners": {
        materials: allMaterialSlugs,
        gradesByMaterial: {
            "stainless-steel": ["ss-304", "ss-304l", "ss-316", "ss-316l"],
        },
    },
};

// Per-product + material image overrides.
// Uncomment and place your custom image in public/images/products/<product-slug>/<material-slug>.jpg
export const productMaterialImages = {
    // 1. Rods & Bar
    "rods-bar/stainless-steel": "/images/products/rods-bar/stainless-steel.jpg",
    "rods-bar/carbon-steel": "/images/products/rods-bar/carbon-steel.jpg",
    "rods-bar/alloy-steel": "/images/products/rods-bar/alloy-steel.jpg",
    "rods-bar/duplex-super-duplex": "/images/products/rods-bar/duplex-super-duplex.jpg",
    "rods-bar/monel": "/images/products/rods-bar/monel.jpg",
    "rods-bar/nickel": "/images/products/rods-bar/nickel.jpg",
    "rods-bar/inconel": "/images/products/rods-bar/inconel.jpg",
    "rods-bar/copper": "/images/products/rods-bar/copper.jpg",
    "rods-bar/titanium": "/images/products/rods-bar/titanium.jpg",

    // 2. Buttweld Fittings
    "buttweld-fittings/stainless-steel": "/images/products/buttweld-fittings/stainless-steel.jpg",
    "buttweld-fittings/carbon-steel": "/images/products/buttweld-fittings/carbon-steel.jpg",
    "buttweld-fittings/alloy-steel": "/images/products/buttweld-fittings/alloy-steel.jpg",
    "buttweld-fittings/duplex-super-duplex": "/images/products/buttweld-fittings/duplex-super-duplex.jpg",
    "buttweld-fittings/monel": "/images/products/buttweld-fittings/monel.jpg",
    "buttweld-fittings/nickel": "/images/products/buttweld-fittings/nickel.jpg",
    "buttweld-fittings/inconel": "/images/products/buttweld-fittings/inconel.jpg",
    "buttweld-fittings/copper": "/images/products/buttweld-fittings/copper.jpg",
    "buttweld-fittings/titanium": "/images/products/buttweld-fittings/titanium.jpg",

    // 3. Pipes & Tubes
    "pipes-tubes/stainless-steel": "/images/products/pipes-tubes/stainless-steel.jpg",
    "pipes-tubes/carbon-steel": "/images/products/pipes-tubes/carbon-steel.jpg",
    "pipes-tubes/alloy-steel": "/images/products/pipes-tubes/alloy-steel.jpg",
    "pipes-tubes/duplex-super-duplex": "/images/products/pipes-tubes/duplex-super-duplex.jpg",
    "pipes-tubes/monel": "/images/products/pipes-tubes/monel.jpg",
    "pipes-tubes/nickel": "/images/products/pipes-tubes/nickel.jpg",
    "pipes-tubes/inconel": "/images/products/pipes-tubes/inconel.jpg",
    "pipes-tubes/copper": "/images/products/pipes-tubes/copper.jpg",
    "pipes-tubes/titanium": "/images/products/pipes-tubes/titanium.jpg",

    // 4. Wire
    "wire/stainless-steel": "/images/products/wire/stainless-steel.jpg",
    "wire/carbon-steel": "/images/products/wire/carbon-steel.jpg",
    "wire/alloy-steel": "/images/products/wire/alloy-steel.jpg",
    "wire/duplex-super-duplex": "/images/products/wire/duplex-super-duplex.jpg",
    "wire/monel": "/images/products/wire/monel.jpg",
    "wire/nickel": "/images/products/wire/nickel.jpg",
    "wire/inconel": "/images/products/wire/inconel.jpg",
    "wire/copper": "/images/products/wire/copper.jpg",
    "wire/titanium": "/images/products/wire/titanium.jpg",

    // 5. Sheets, Plates & Coil
    "sheets-plates-coil/stainless-steel": "/images/products/sheets-plates-coil/stainless-steel.jpg",
    "sheets-plates-coil/carbon-steel": "/images/products/sheets-plates-coil/carbon-steel.jpg",
    "sheets-plates-coil/alloy-steel": "/images/products/sheets-plates-coil/alloy-steel.jpg",
    "sheets-plates-coil/duplex-super-duplex": "/images/products/sheets-plates-coil/duplex-super-duplex.jpg",
    "sheets-plates-coil/monel": "/images/products/sheets-plates-coil/monel.jpg",
    "sheets-plates-coil/nickel": "/images/products/sheets-plates-coil/nickel.jpg",
    "sheets-plates-coil/inconel": "/images/products/sheets-plates-coil/inconel.jpg",
    "sheets-plates-coil/copper": "/images/products/sheets-plates-coil/copper.jpg",
    "sheets-plates-coil/titanium": "/images/products/sheets-plates-coil/titanium.jpg",

    // 6. Flanges
    "flanges/stainless-steel": "/images/products/flanges/stainless-steel.jpg",
    "flanges/carbon-steel": "/images/products/flanges/carbon-steel.jpg",
    "flanges/alloy-steel": "/images/products/flanges/alloy-steel.jpg",
    "flanges/duplex-super-duplex": "/images/products/flanges/duplex-super-duplex.jpg",
    "flanges/monel": "/images/products/flanges/monel.jpg",
    "flanges/nickel": "/images/products/flanges/nickel.jpg",
    "flanges/inconel": "/images/products/flanges/inconel.jpg",
    "flanges/copper": "/images/products/flanges/copper.jpg",
    "flanges/titanium": "/images/products/flanges/titanium.jpg",

    // 7. Forged Fittings
    "forged-fittings/stainless-steel": "/images/products/forged-fittings/stainless-steel.jpg",
    "forged-fittings/carbon-steel": "/images/products/forged-fittings/carbon-steel.jpg",
    "forged-fittings/alloy-steel": "/images/products/forged-fittings/alloy-steel.jpg",
    "forged-fittings/duplex-super-duplex": "/images/products/forged-fittings/duplex-super-duplex.jpg",
    "forged-fittings/monel": "/images/products/forged-fittings/monel.jpg",
    "forged-fittings/nickel": "/images/products/forged-fittings/nickel.jpg",
    "forged-fittings/inconel": "/images/products/forged-fittings/inconel.jpg",
    "forged-fittings/copper": "/images/products/forged-fittings/copper.jpg",
    "forged-fittings/titanium": "/images/products/forged-fittings/titanium.jpg",

    // 8. Valves
    "valves/stainless-steel": "/images/products/valves/stainless-steel.jpg",
    "valves/carbon-steel": "/images/products/valves/carbon-steel.jpg",
    "valves/alloy-steel": "/images/products/valves/alloy-steel.jpg",
    "valves/duplex-super-duplex": "/images/products/valves/duplex-super-duplex.jpg",
    "valves/monel": "/images/products/valves/monel.jpg",
    "valves/nickel": "/images/products/valves/nickel.jpg",
    "valves/inconel": "/images/products/valves/inconel.jpg",
    "valves/copper": "/images/products/valves/copper.jpg",
    "valves/titanium": "/images/products/valves/titanium.jpg",

    // 9. Angles - Chanel & Flats
    "angles-channel-flats/stainless-steel": "/images/products/angles-channel-flats/stainless-steel.jpg",
    "angles-channel-flats/carbon-steel": "/images/products/angles-channel-flats/carbon-steel.jpg",
    "angles-channel-flats/alloy-steel": "/images/products/angles-channel-flats/alloy-steel.jpg",
    "angles-channel-flats/duplex-super-duplex": "/images/products/angles-channel-flats/duplex-super-duplex.jpg",
    "angles-channel-flats/monel": "/images/products/angles-channel-flats/monel.jpg",
    "angles-channel-flats/nickel": "/images/products/angles-channel-flats/nickel.jpg",
    "angles-channel-flats/inconel": "/images/products/angles-channel-flats/inconel.jpg",
    "angles-channel-flats/copper": "/images/products/angles-channel-flats/copper.jpg",
    "angles-channel-flats/titanium": "/images/products/angles-channel-flats/titanium.jpg",

    // 10. Fastners
    "fastners/stainless-steel": "/images/products/fastners/stainless-steel.jpg",
    "fastners/carbon-steel": "/images/products/fastners/carbon-steel.jpg",
    "fastners/alloy-steel": "/images/products/fastners/alloy-steel.jpg",
    "fastners/duplex-super-duplex": "/images/products/fastners/duplex-super-duplex.jpg",
    "fastners/monel": "/images/products/fastners/monel.jpg",
    "fastners/nickel": "/images/products/fastners/nickel.jpg",
    "fastners/inconel": "/images/products/fastners/inconel.jpg",
    "fastners/copper": "/images/products/fastners/copper.jpg",
    "fastners/titanium": "/images/products/fastners/titanium.jpg",
};
