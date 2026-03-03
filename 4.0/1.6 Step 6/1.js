/*
MapBiomas Indonesia Collection 4.0.

        Themes                  : Landcover dynamic - basic class.
        Covered period          : 1988-2024.
        
        Step                    : 06 Attributing training sample with spectral parameters.

Date                    : Monday, 26th May 2025.
*/

//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//General information (to be adjusted)----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
var version_sample_in      = 'v1'  // inputed sample version
var version_out            = 1     // Version that will be saved
var dir_mosaic             = 'projects/mapbiomas-indonesia/MOSAICS/Landsat_SR_C3'
var assetRegions           = 'projects/mapbiomas-indonesia/ANCILLARY_DATA/MBI_regions_v4'
var dir_sample             = 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01a_primary_sample_raw/'
var dir_trained_sample_out = 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/'

// define the region name
var regionName = 'Region_1' //--> divided into 35 regions

// var stable_map = ee.Image('projects/mapbiomas-indonesia/CrossCutting_Col3/Mangrove/02_secondary_samples/02_MBI_C3_secondary_stable_map_idn').rename('reference')
// print('stable_map',stable_map)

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

var featureSpace = [
                    'slope',
                    'median_blue', 'median_green', 'median_red', 'median_nir', 'median_swir1', 'median_swir2',
                    'median_ndvi', 'median_ndvi_dry', 'median_ndwi_dry', 'median_ndfi_dry', 'median_wefi_dry',
                    'median_ndvi_wet', 'median_ndwi_wet', 'median_ndfi_wet', 'median_wefi_wet',
                    'median_pri', 'median_gv', 'median_gvs', 'median_npv', 'stdDev_npv', 'median_soil', 'stdDev_soil',
                    'median_shade', 'median_cloud', 'median_ndfi', 'stdDev_ndfi', 'median_sefi', 'stdDev_sefi', 'median_wefi',
                    'median_evi', 'median_evi2', 'median_savi', 'median_cai', 'median_ndsi', 'median_ndwi', 'median_mmri',
                    'median_gcvi', 'median_ndbi', 'median_nbr', 'median_tgi', 'median_nir_entropy', 'median_green_entropy',
                    'median_nir_contrast', 'median_nir_correlation', 'median_totalnitrate',
                    'longitude',
                    'latitude'
                    ];

var mosaics  = ee.ImageCollection(dir_mosaic)

var regions  = ee.FeatureCollection(assetRegions);
var selectedRegion = regions.filter(ee.Filter.eq('Region_ID', regionName));
var region = typeof (userRegion) !== 'undefined' ? userRegion : selectedRegion;

var vis_landsat     = {'bands': ['median_swir1', 'median_nir', 'median_red'], 'min': 91.42, 'max': 4479.58, 'gamma': 1}
var palettes        = require('users/mapbiomas/modules:Palettes.js');
var mapbiomasPalette = palettes.get('classification7');
        var vis      = {'min': 0, 'max': 62, 'palette': mapbiomasPalette, 'format': 'png'};

// Map.addLayer(stable_map.clip(region), vis, 'Reference map')

var sample_points = ee.FeatureCollection(dir_sample + 'mbi_c4_primary_sample_raw_smaller_scope_'+ regionName +'-points_'+ version_sample_in)
                      .filterMetadata('type', 'equals', 'training')
                      .filterBounds(region)
print('sample_points',sample_points.size())

var samplesFinal = sample_points

var classifiedList = [];

years.forEach(
    function (year) {

         var mosaicYear = mosaics
            .filter(ee.Filter.eq('year_id', year))
            .mosaic()
            .clip(region)

        mosaicYear = mosaicYear.addBands(ee.Image.pixelLonLat());
        mosaicYear = mosaicYear.select(featureSpace);

        // Collect the spectral information to get the trained samples
        var trainedSamples = mosaicYear
            //.addBands(stable_map)
            .reduceRegions({
            'collection': samplesFinal,
            'reducer': ee.Reducer.first(),
            'scale': 30,
            'tileScale': 2
        });

        Map.addLayer(mosaicYear, vis_landsat, year + ' ' + regionName + ' [mosaic]', false);
        trainedSamples = trainedSamples
        // print('trainedSamples',trainedSamples.limit(1))
        // Map.addLayer(trainedSamples, {}, 'trainedSamples', false)

        var outputName = dir_trained_sample_out + 'mbi_c4_primary_sample_trained_smaller_scope_' + regionName + '-points_v'+version_out + '_' + year.toString()

        Export.table.toAsset(
            {
                'collection': trainedSamples,
                'description': 'mbi_c4_primary_sample_trained_smaller_scope_' + regionName + '-points_v'+version_out + '_' + year.toString(),
                'assetId': outputName
            }
        );

    }
);
