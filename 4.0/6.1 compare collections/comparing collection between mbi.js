
// BLUE only in collection 3
// RED  only in colleciton 2
// GRAY in both 

var reference = ee.Image('projects/mapbiomas-indonesia/public/collection2/mapbiomas_indonesia_collection2_integration_v1')
var new__data = ee.Image("projects/mapbiomas-public/assets/indonesia/lulc/collection3/mapbiomas_indonesia_collection3_integration_v1")

print(reference)
print(new__data)

// listar classes para performar a análise 
var classes = [3,5,13,18,19,35,9,21,30,25,33,31,40,76];
          
// listar anos para poerformar a análise
var years = [2022];

//Palette
var Palettes = require('users/mapbiomas/modules:Palettes.js');
var palette = Palettes.get('classification8');
var vis = {
          'min': 0,
          'max': 62,
          'palette': palette,
          'format': 'png'
      };

// for each class 
years.forEach(function(year_j) {
  // for each year

  classes.forEach(function(class_i) {
    var images = ee.Image([]);
    
    var reference_j = reference.select('classification_'+year_j)
    var new__data_j = new__data.select('classification_'+year_j)

    var conc = ee.Image(0).where(new__data_j.eq(class_i).and(reference_j.eq(class_i)), 1)   // [1]: Both
                          .where(new__data_j.eq(class_i).and(reference_j.neq(class_i)), 2)  // [2]: only in new__data
                          .where(new__data_j.neq(class_i).and(reference_j.eq(class_i)), 3)  // [3]: only in reference
                          //.updateMask(biomes.eq(4));
    
    conc = conc.updateMask(conc.neq(0)).rename('territory_' + year_j);
    
    // build sinthetic image to compute areas
    var synt = ee.Image(0).where(conc.eq(1), new__data_j)
                          .where(conc.eq(2), reference_j)
                          .where(conc.eq(3), new__data_j)
                          .updateMask(conc)
                          .rename(['classification_' + year_j]);
    // build database
    images = images.addBands(conc).addBands(synt);

      Map.addLayer(images.select(['territory_' + year_j]), {palette: [
        'gray', 'blue', 'red'], min:1, max:3}, year_j + ' Agreement - Class ' + class_i, false);

  });
  Map.addLayer(reference.select('classification_'+year_j), vis, 'Reference '+year_j, false)
  Map.addLayer(new__data.select('classification_'+year_j).selfMask(), vis, 'New__data '+year_j, false)
 
});


/**
 * 
 */
var Chart = {

    options: {
        'title': 'Inspector',
        'legend': 'none',
        'chartArea': {
            left: 30,
            right: 2,
        },
        'titleTextStyle': {
            color: '#ffffff',
            fontSize: 10,
            bold: true,
            italic: false
        },
        'tooltip': {
            textStyle: {
                fontSize: 10,
            },
            // isHtml: true
        },
        'backgroundColor': '#21242E',
        'pointSize': 6,
        'crosshair': {
            trigger: 'both',
            orientation: 'vertical',
            focused: {
                color: '#dddddd'
            }
        },
        'hAxis': {
            // title: 'Date', //muda isso aqui
            slantedTextAngle: 90,
            slantedText: true,
            textStyle: {
                color: '#ffffff',
                fontSize: 8,
                fontName: 'Arial',
                bold: false,
                italic: false
            },
            titleTextStyle: {
                color: '#ffffff',
                fontSize: 10,
                fontName: 'Arial',
                bold: true,
                italic: false
            },
            viewWindow: {
                max: 23,
                min: 0
            },
            gridlines: {
                color: '#21242E',
                interval: 1
            },
            minorGridlines: {
                color: '#21242E'
            }
        },
        'vAxis': {
            title: 'Class', // muda isso aqui
            textStyle: {
                color: '#ffffff',
                fontSize: 10,
                bold: false,
                italic: false
            },
            titleTextStyle: {
                color: '#ffffff',
                fontSize: 10,
                bold: false,
                italic: false
            },
            viewWindow: {
                max: 40,
                min: 0
            },
            gridlines: {
                color: '#21242E',
                interval: 2
            },
            minorGridlines: {
                color: '#21242E'
            }
        },
        'lineWidth': 0,
//         'width': '450px',
        'height': '150px',
        'margin': '0px 0px 0px 0px',
        'series': {
            0: { color: '#21242E' }
        },

    },

    assets: {
        image: null,
        imagef: null
    },

    data: {
        image: null,
        imagef: null,
        point: null
    },
//var classes = [3,5,13,18,19,35,9,21,30,25,33,31];

    legend: {
         0: { 'color': palette[0], 'name': 'Ausência de dados' },
         3: { 'color': palette[3], 'name': 'Forest Formation' },
         5: { 'color': palette[5], 'name': 'Mangrove' },
        13: { 'color': palette[13], 'name': 'Other Non Forest Formations' },
        18: { 'color': palette[18], 'name': 'Agriculture' },
        19: { 'color': palette[19], 'name': 'Annual Crop' },
        35: { 'color': palette[35], 'name': 'Palm Oil' },
         9: { 'color': palette[9], 'name': 'Forest Plantation' },
        21: { 'color': palette[21], 'name': 'Other Agriculture' },
        30: { 'color': palette[30], 'name': 'Mining' },
        25: { 'color': palette[25], 'name': 'Other Non Vegetation' },
        33: { 'color': palette[33], 'name': 'River, Lake and Ocean' },
        31: { 'color': palette[31], 'name': 'Aquaculture' },

    },

    loadData: function () {
        Chart.data.image = new__data;
//        Chart.data.imagef = count_nat;
    },

    init: function () {
        Chart.loadData();
        Chart.ui.init();
    },

    getSamplePoint: function (image, points) {

        var sample = image.sampleRegions({
            'collection': points,
            'scale': 30,
            'geometries': true
        });

        return sample;
    },

    ui: {

        init: function () {

            Chart.ui.form.init();
            Chart.ui.activateMapOnClick();

        },

        activateMapOnClick: function () {

            Map.onClick(
                function (coords) {
                    var point = ee.Geometry.Point(coords.lon, coords.lat);

                    var bandNames = Chart.data.image.bandNames();

                    var newBandNames = bandNames.map(
                        function (bandName) {
                            var name = ee.String(ee.List(ee.String(bandName).split('_')).get(1));

                            return name;
                        }
                    );

                    var image = Chart.data.image.select(bandNames, newBandNames);
//                    var imagef = Chart.data.imagef.select(bandNames, newBandNames);

//                    Chart.ui.inspect(Chart.ui.form.chartInspectorf, imagef, point, 1.0);
                    Chart.ui.inspect(Chart.ui.form.chartInspector, image, point, 1.0);
                }
            );

            Map.style().set('cursor', 'crosshair');
        },

        refreshGraph: function (chart, sample, opacity) {

            sample.evaluate(
                function (featureCollection) {

                    if (featureCollection !== null) {
                        // print(featureCollection.features);

                        var pixels = featureCollection.features.map(
                            function (features) {
                                return features.properties;
                            }
                        );

                        var bands = Object.getOwnPropertyNames(pixels[0]);

                        // Add class value
                        var dataTable = bands.map(
                            function (band) {
                                var value = pixels.map(
                                    function (pixel) {
                                        return pixel[band];
                                    }
                                );

                                return [band].concat(value);
                            }
                        );

                        // Add point style and tooltip
                        dataTable = dataTable.map(
                            function (point) {
                                var color = Chart.legend[point[1]].color;
                                var name = Chart.legend[point[1]].name;
                                var value = String(point[1]);

                                var style = 'point {size: 4; fill-color: ' + color + '; opacity: ' + opacity + '}';
                                var tooltip = 'year: ' + point[0] + ', class: [' + value + '] ' + name;

                                return point.concat(style).concat(tooltip);
                            }
                        );

                        var headers = [
                            'serie',
                            'id',
                            { 'type': 'string', 'role': 'style' },
                            { 'type': 'string', 'role': 'tooltip' }
                        ];

                        dataTable = [headers].concat(dataTable);

                        chart.setDataTable(dataTable);

                    }
                }
            );
        },

        refreshMap: function () {

            var pointLayer = Map.layers().filter(
                function (layer) {
                    return layer.get('name') === 'Point';
                }
            );

            if (pointLayer.length > 0) {
                Map.remove(pointLayer[0]);
                Map.addLayer(Chart.data.point, { color: 'red' }, 'Point');
            } else {
                Map.addLayer(Chart.data.point, { color: 'red' }, 'Point');
            }

        },

        inspect: function (chart, image, point, opacity) {

            // aqui pode fazer outras coisas além de atualizar o gráfico
            Chart.data.point = Chart.getSamplePoint(image, ee.FeatureCollection(point));

            Chart.ui.refreshMap(Chart.data.point);
            Chart.ui.refreshGraph(chart, Chart.data.point, opacity);

        },

        form: {

            init: function () {

                Chart.ui.form.panelChart.add(Chart.ui.form.chartInspector);
//                Chart.ui.form.panelChart.add(Chart.ui.form.chartInspectorf);

                Chart.options.title = 'Collection 2';
                Chart.ui.form.chartInspector.setOptions(Chart.options);

//                Chart.options.title = 'Integrated - ft';
//                Chart.ui.form.chartInspectorf.setOptions(Chart.options);

                // Chart.ui.form.chartInspector.onClick(
                //     function (xValue, yValue, seriesName) {
                //         print(xValue, yValue, seriesName);
                //     }
                // );

                Map.add(Chart.ui.form.panelChart);
            },

            panelChart: ui.Panel({
                'layout': ui.Panel.Layout.flow('vertical'),
                'style': {
                    'width': '350px',
                    // 'height': '200px',
                    'position': 'bottom-right',
                    'margin': '0px 0px 0px 0px',
                    'padding': '0px',
                    'backgroundColor': '#21242E'
                },
            }),

            chartInspector: ui.Chart([
                ['Serie', ''],
                ['', -1000], // número menor que o mínimo para não aparecer no gráfico na inicialização
            ]),

//            chartInspectorf: ui.Chart([
//                ['Serie', ''],
//                ['', -1000], // número menor que o mínimo para não aparecer no gráfico na inicialização
//            ])
        }
    }
};

Chart.init();