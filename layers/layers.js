var wms_layers = [];


        var lyr_OpenTopoMap_0 = new ol.layer.Tile({
            'title': 'OpenTopoMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">Kartendaten: © OpenStreetMap-Mitwirkende, SRTM | Kartendarstellung: © OpenTopoMap (CC-BY-SA)</a>',
                url: 'https://a.tile.opentopomap.org/{z}/{x}/{y}.png'
            })
        });
var format_frog_census_1 = new ol.format.GeoJSON();
var features_frog_census_1 = format_frog_census_1.readFeatures(json_frog_census_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_frog_census_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_frog_census_1.addFeatures(features_frog_census_1);
var lyr_frog_census_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_frog_census_1, 
                style: style_frog_census_1,
                popuplayertitle: 'frog_census',
                interactive: true,
                title: '<img src="styles/legend/frog_census_1.png" /> frog_census'
            });

lyr_OpenTopoMap_0.setVisible(true);lyr_frog_census_1.setVisible(true);
var layersList = [lyr_OpenTopoMap_0,lyr_frog_census_1];
lyr_frog_census_1.set('fieldAliases', {'gid': 'gid', 'unique_id': 'unique_id', 'date': 'date', 'time_start': 'time_start', 'latitude': 'latitude', 'longitude': 'longitude', 'type_of_ob': 'type_of_ob', 'scientific': 'scientific', 'common_nam': 'common_nam', 'number': 'number', });
lyr_frog_census_1.set('fieldImages', {'gid': '', 'unique_id': '', 'date': '', 'time_start': '', 'latitude': '', 'longitude': '', 'type_of_ob': '', 'scientific': '', 'common_nam': '', 'number': '', });
lyr_frog_census_1.set('fieldLabels', {'gid': 'no label', 'unique_id': 'no label', 'date': 'no label', 'time_start': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'type_of_ob': 'no label', 'scientific': 'no label', 'common_nam': 'header label - visible with data', 'number': 'no label', });
lyr_frog_census_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});