//Step 8: Creating stable map in smaller scope v1 :
/*
MapBiomas Indonesia Collection 3.0.

        Themes                  : Landcover dynamic - basic class.
        Covered period          : 1988-2024.
        
        Step                    : 05 Creating stable map.

Date                    : Tuesday, 27th August 2024.
*/

//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//General information (to be adjusted)----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
        /*
        Class code
        03: Forest (Hutan)
        13: Natural non forest (Tutupan alami selain hutan, misal: savana/padang rumput, rawa, semak, belukar)
        21: Other agriculture (Pertanian)
        25: Other non vegetated area (Tutupan bukan vegetasi, misal: pemukiman, jalan)
        33: Water (Perairan)
        */
        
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
            
var freq                  = 31 //numbers of occorrences to be stable = 38 maximum
var dir_class             = 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_classify_primary_sample_smaller_scope_v1_1988_2024'
var dir_stable_out        = 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/'

var palettes        = require('users/mapbiomas/modules:Palettes.js');
var mapbiomasPalette = palettes.get('classification7');
        var vis      = {'min': 0, 'max': 62, 'palette': mapbiomasPalette, 'format': 'png'};

var class_map = ee.Image(dir_class)

print(class_map)

var image = class_map

//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// User defined functions-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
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

var filtered2 = ee.Image(imageFilledtnt0)

var colList = ee.List([])
var class_map00 = filtered2.select('classification_1988').rename('remapped')
colList = colList.add(class_map00)

for (var i_year=0;i_year<years.length; i_year++){
  var year = years[i_year];
  var col3year = filtered2.select('classification_'+year).rename('remapped')
  colList = colList.add(col3year)
};

var collection = ee.ImageCollection(colList)

var unique = function(arr) {
    var u = {},
        a = [];
    for (var i = 0, l = arr.length; i < l; ++i) {
        if (!u.hasOwnProperty(arr[i])) {
            a.push(arr[i]);
            u[arr[i]] = 1;
        }
    }
    return a;
};

var getFrenquencyMask = function(collection, classId) {

    var classIdInt = parseInt(classId, 10);

    var maskCollection = collection.map(function(image) {
        return image.eq(classIdInt);
    });

    var frequency = maskCollection.reduce(ee.Reducer.sum());

    var frequencyMask = frequency.gte(classFrequency[classId])
        .multiply(classIdInt)
        .toByte();

    frequencyMask = frequencyMask.mask(frequencyMask.eq(classIdInt));

    return frequencyMask.rename('frequency').set('class_id', classId);
};
///////////////////////////
//FUNCTION: LOOP for each carta

var list_image = ee.List([]);

var classFrequency = {"3": freq, "5": freq, "9": freq, "13": freq, "21": freq, "25": freq, "30": freq, "31": freq, "33": freq, "35": freq, "40": freq}

var frequencyMasks = Object.keys(classFrequency).map(function(classId) {
    return getFrenquencyMask(collection, classId);
});

frequencyMasks = ee.ImageCollection.fromImages(frequencyMasks);

var referenceMap = frequencyMasks.reduce(ee.Reducer.firstNonNull());

        var blank = ee.Image(27).clip(erase)
        referenceMap = referenceMap.blend(blank)
        referenceMap = referenceMap.mask(referenceMap.neq(27)).rename("reference");

              Map.addLayer(referenceMap, vis, 'Stable Samples 88 a 24', true);

referenceMap = referenceMap.set('type', 'Stable_map')
                           .set('freq', freq)

Export.image.toAsset({
  "image": referenceMap.toInt8(),
  "description":  '03a_mbi_c4_stable_map_smaller_scope_v1_' + freq + '_freq',
  "assetId": dir_stable_out + '03a_mbi_c4_stable_map_smaller_scope_v1_' + freq + '_freq',
  "scale": 30,
  "pyramidingPolicy": {
      '.default': 'mode'
  },
  "maxPixels": 1e13,
  "region": geometry
});    

