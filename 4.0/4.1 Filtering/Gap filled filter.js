/*
MapBiomas Indonesia Collection 4.0.

        Themes                  : Landcover dynamic - basic class.
        Covered period          : 1988-2024.
        
        Step                    : 04 Filter - Gap filled ToA.

Date                    : Friday, 30th May 2025.
*/

//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//General information (to be adjusted)--------------------------------------------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Asset locations
var dir_output = 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/04_filters/'
var version_class_out = 'v1'

var year_check = 1994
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

var vis_landsat     = {'bands': ['median_swir1', 'median_nir', 'median_red'], 'min': 91.42, 'max': 4479.58, 'gamma': 1}
var palettes        = require('users/mapbiomas/modules:Palettes.js');
var mapbiomasPalette = palettes.get('classification7');
        var vis      = {'min': 0, 'max': 62, 'palette': mapbiomasPalette, 'format': 'png'};

//Loading Boundary Data ----------------------------------------------------------------------------------------------------------------------------------------------------------------
//1. MapBiomas Indonesia regions--------------------------------------------------------------------------------------------------------------------------------------------------------
var mbi_region_idn      = ee.FeatureCollection('projects/mapbiomas-indonesia/ANCILLARY_DATA/MBI_regions_v4')
    Map.addLayer(mbi_region_idn, {}, 'Regions of Indonesia', false)

//Loading Assset------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//1. Classification result--------------------------------------------------------------------------------------------------------------------------------------------------------------
var image = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03c_mbi_c4_classify_basic_classes').selfMask()
//Map.addLayer(image.select('classification_'+year), vis, 'Class '+year, true);

/**
 * User defined functions
 */
var applyGapFill = function (image) {

    // apply the gap fill form t0 until tn
    var imageFilledt0tn = bandNames.slice(1)
        .iterate(
            function (bandName, previousImage) {

                var currentImage = image.select(ee.String(bandName));

                previousImage = ee.Image(previousImage);

                currentImage = currentImage.unmask(
                    previousImage.select([0]));

                return currentImage.addBands(previousImage);

            }, ee.Image(imageAllBands.select([bandNames.get(0)]))
        );

    imageFilledt0tn = ee.Image(imageFilledt0tn);

    // apply the gap fill form tn until t0
    var bandNamesReversed = bandNames.reverse();

    var imageFilledtnt0 = bandNamesReversed.slice(1)
        .iterate(
            function (bandName, previousImage) {

                var currentImage = imageFilledt0tn.select(ee.String(bandName));

                previousImage = ee.Image(previousImage);

                currentImage = currentImage.unmask(
                    previousImage.select(previousImage.bandNames().length().subtract(1)));

                return previousImage.addBands(currentImage);

            }, ee.Image(imageFilledt0tn.select([bandNamesReversed.get(0)]))
        );

    imageFilledtnt0 = ee.Image(imageFilledtnt0).select(bandNames);

    return imageFilledtnt0;
};

// get band names list 
var bandNames = ee.List(
    years.map(
        function (year) {
            return 'classification_' + String(year);
        }
    )
);

// generate a histogram dictionary of [bandNames, image.bandNames()]
var bandsOccurrence = ee.Dictionary(
    bandNames.cat(image.bandNames()).reduce(ee.Reducer.frequencyHistogram())
);

print(bandsOccurrence, 'Band_occurance');

// insert a masked band 
var bandsDictionary = bandsOccurrence.map(
    function (key, value) {
        return ee.Image(
            ee.Algorithms.If(
                ee.Number(value).eq(2),
                image.select([key]).byte(),
                ee.Image().rename([key]).byte().updateMask(image.select(0))
            )
        );
    }
);

// convert dictionary to image
var imageAllBands = ee.Image(
    bandNames.iterate(
        function (band, image) {
            return ee.Image(image).addBands(bandsDictionary.get(ee.String(band)));
        },
        ee.Image().select()
    )
);

// generate image pixel years
var imagePixelYear = ee.Image.constant(years)
    .updateMask(imageAllBands)
    .rename(bandNames);

// apply the gap fill
var imageFilledtnt0 = applyGapFill(imageAllBands);
var imageFilledYear = applyGapFill(imagePixelYear);

Map.addLayer(image.select('classification_'+year_check), vis, 'image '+year_check);
Map.addLayer(imageFilledtnt0.select('classification_'+year_check), vis, 'Gap fill '+year_check);

imageFilledtnt0 = imageFilledtnt0.set('vesion', version_class_out)
                                 .set('filter', 'Gap filled');

print(imageFilledtnt0);

// add connected pixels bands
var imageFilledConnected = imageFilledtnt0.addBands(
    imageFilledtnt0
        .connectedPixelCount(100, true)
        .rename(bandNames.map(
            function (band) {
                return ee.String(band).cat('_conn')
            }
        ))
);

print(imageFilledConnected)

Export.image.toAsset({
  "image": imageFilledConnected.toInt8(),
  "description": '05a_basic_C4_filter_gap_filled_' + version_class_out,
  "assetId": dir_output + '05a_basic_C4_filter_gap_filled_' + version_class_out,
  "scale": 30,
  "pyramidingPolicy": {
      '.default': 'mode'
  },
  "maxPixels": 1e13,
  "region": mbi_region_idn
});    
