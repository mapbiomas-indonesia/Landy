/*
MapBiomas Indonesia Collection 4.0.

        Themes                  : Landcover dynamic - basic class.
        Covered period          : 1988-2024.
        
        Step                    :  04 Filter - Temporal (T2).

Date                    : Sunday, 1st June 2025.
*/

//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//General information (to be adjusted)--------------------------------------------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Asset locations
var dir_output = 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/04_filters/'

//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Loading Boundary Data ----------------------------------------------------------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
        /*
        Class code
        03: Forest (Hutan)
        13: Natural non forest (Tutupan alami selain hutan, misal: savana/padang rumput, rawa, semak, belukar)
        21: Other agriculture (Pertanian)
        25: Other non vegetated area (Tutupan bukan vegetasi, misal: pemukiman, jalan)
        33: Water (Perairan)
        */
        
var palettes        = require('users/mapbiomas/modules:Palettes.js');
var mapbiomasPalette = palettes.get('classification7');
        var vis      = {'min': 0, 'max': 62, 'palette': mapbiomasPalette, 'format': 'png'};

// Input Collection
var asset = "projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/04_filters/05b_basic_C4_filter_spatial_v1";

var rules = [
  //General 3 repetitions
    {
        't1': [3],
        't2': [13, 21, 25, 33],
        't3': [3],
        't4': [3],
        'result': 3
    },
    {
        't1': [13],
        't2': [3, 21, 25, 33],
        't3': [13],
        't4': [13],
        'result': 13
    },
    {
        't1': [21],
        't2': [3, 13, 25, 33],
        't3': [21],
        't4': [21],
        'result': 21
    },
    {
        't1': [25],
        't2': [3, 13, 21, 33],
        't3': [25],
        't4': [25],
        'result': 25
    },
    {
        't1': [33],
        't2': [3, 13, 21, 25],
        't3': [33],
        't4': [33],
        'result': 33
    },

  //General 2 repetitions
    {
        't1': [13],
        't2': [3, 21, 25, 33],
        't3': [13],
        't4': [21, 25, 33],
        'result': 13
    },
    {
        't1': [25],
        't2': [3, 13, 21],
        't3': [25],
        't4': [13, 33, 21],
        'result': 25
    },
    {
        't1': [33],
        't2': [3, 13],
        't3': [33],
        't4': [3, 13, 21, 25],
        'result': 33
    },
    {
        't1': [21],
        't2': [3, 13, 25, 33],
        't3': [21],
        't4': [3, 13, 25, 33],
        'result': 21
    },
    {
        't1': [3],
        't2': [13, 21, 33],
        't3': [25],
        't4': [13, 25],
        'result': 25
    },
    {
        't1': [13],
        't2': [3],
        't3': [25, 33],
        't4': [21, 33],
        'result': 21
    },
 
];

var years = [
              1988, 1989, 1990, 1991, 1992,
              1993, 1994, 1995, 1996, 1997, 
              1998, 1999, 2000, 2001, 2002, 
              2003, 2004, 2005, 2006, 2007, 
              2008, 2009, 2010, 2011, 2012, 
              2013, 2014, 2015, 2016, 2017, 
              2018, 2019, 2020, 2021, 2022, 
              2023, 2024
            ];

var gridYears = [1999, 2000, 2001, 2002];

var applyRules = function (classification, years, rules) {

    rules = ee.List(rules);

    classification = ee.List(years.slice(0, years.length - 3))
        .iterate(
            function (year, classification) {

                year = ee.Number(year).int16();
                classification = ee.Image(classification);

                // for each rule
                classification = rules.iterate(
                    function (rule, classification) {

                        rule = ee.Dictionary(rule);
                        classification = ee.Image(classification);

                        var imaget1 = classification.select([ee.String('classification_').cat(ee.String(year))]);
                        var imaget2 = classification.select([ee.String('classification_').cat(ee.String(year.add(1)))]);
                        var imaget3 = classification.select([ee.String('classification_').cat(ee.String(year.add(2)))]);
                        var imaget4 = classification.select([ee.String('classification_').cat(ee.String(year.add(3)))]);

                        var idst1 = ee.List(rule.get('t1'));
                        var idst2 = ee.List(rule.get('t2'));
                        var idst3 = ee.List(rule.get('t3'));
                        var idst4 = ee.List(rule.get('t4'));

                        var ruleMask = imaget1.remap(idst1, ee.List.repeat(1, idst1.length()), 0)
                            .and(imaget2.remap(idst2, ee.List.repeat(1, idst2.length()), 0))
                            .and(imaget3.remap(idst3, ee.List.repeat(1, idst3.length()), 0))
                            .and(imaget4.remap(idst4, ee.List.repeat(1, idst4.length()), 0));

                        imaget2 = imaget2.where(ruleMask, ee.Number(rule.get('result')))
                            .rename(imaget2.bandNames());

                        return classification.addBands(
                            {
                                'srcImg': imaget2,
                                'overwrite': true
                            }
                        );
                    },
                    classification
                );

                return ee.Image(classification);
            },
            classification
        );

    classification = ee.Image(classification);

    return classification;

};

/**
 * 
 */
var classification = ee.Image(asset)

var filtered = applyRules(classification, years, rules);

filtered = ee.Image(filtered);

print(filtered);

//
var labelStyle = { 'position': 'bottom-right' };

var mapsBefore = [
    ui.Map().add(ui.Label(String(gridYears[0]), labelStyle)),
    ui.Map().add(ui.Label(String(gridYears[1]), labelStyle)),
    ui.Map().add(ui.Label(String(gridYears[2]), labelStyle)),
    ui.Map().add(ui.Label(String(gridYears[3]), labelStyle))
];

var mapsAfter = [
    ui.Map().add(ui.Label(String(gridYears[0]), labelStyle)),
    ui.Map().add(ui.Label(String(gridYears[1]), labelStyle)),
    ui.Map().add(ui.Label(String(gridYears[2]), labelStyle)),
    ui.Map().add(ui.Label(String(gridYears[3]), labelStyle))
];

var panelBefore = ui.Panel(mapsBefore,
    ui.Panel.Layout.Flow('horizontal'), {
    stretch: 'both'
});

var panelAfter = ui.Panel(mapsAfter,
    ui.Panel.Layout.Flow('horizontal'), {
    stretch: 'both'
});

var widgetGrid = ui.Panel(
    [
        panelBefore,
        panelAfter
    ],
    ui.Panel.Layout.Flow('vertical'), {
    stretch: 'both'
}
);

ui.root.widgets().reset([widgetGrid]);

ui.Map.Linker(mapsBefore.concat(mapsAfter));

gridYears.forEach(
    function (year) {
        mapsBefore[gridYears.indexOf(year)].addLayer(classification, {
            'bands': 'classification_' + String(year),
            'min': 0,
            'max': 62,
            'palette': mapbiomasPalette,
            'format': 'png'
        },
            'integrated ' + String(year),
            true
        );

        mapsBefore[gridYears.indexOf(year)].addLayer(filtered, {
            'bands': 'classification_' + String(year),
            'min': 0,
            'max': 62,
            'palette': mapbiomasPalette,
            'format': 'png'
        },
            'filtered ' + String(year),
            false
        );

        mapsAfter[gridYears.indexOf(year)].addLayer(filtered, {
            'bands': 'classification_' + String(year),
            'min': 0,
            'max': 62,
            'palette': mapbiomasPalette,
            'format': 'png'
        },
            'filtered ' + String(year),
            true
        );

        mapsAfter[gridYears.indexOf(year)].addLayer(classification, {
            'bands': 'classification_' + String(year),
            'min': 0,
            'max': 62,
            'palette': mapbiomasPalette,
            'format': 'png'
        },
            'integrated ' + String(year),
            false
        );
    }
);

mapsBefore[0].setCenter(117.38863368803061,3.4956664449635935, 12);

Export.image.toAsset({
    'image': filtered.set('rules', 't2'),
    'description': '05c_basic_C4_filter_temporal_t2',
    'assetId': dir_output+'05c_basic_C4_filter_temporal_t2',
    'pyramidingPolicy': {
        ".default": "mode"
    },
    'region': geometry,
    'scale': 30,
    'maxPixels': 1e13
})
