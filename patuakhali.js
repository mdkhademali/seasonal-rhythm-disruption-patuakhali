/*************************************************
 * PROJECT: Seasonal Rhythm Disruption – Patuakhali
 * PERIOD: 2001–2024
 * DATA: MODIS NDVI | CHIRPS Rainfall | ERA5 Temp
 *************************************************/


var district = ee.FeatureCollection("FAO/GAUL/2015/level2")
  .filter(ee.Filter.eq('ADM2_NAME', 'Patuakhali'));

Map.centerObject(district, 9);
Map.addLayer(district, {color: 'red'}, 'Patuakhali Boundary');

var startYear = 2001;
var endYear   = 2024;

var ndvi = ee.ImageCollection("MODIS/061/MOD13Q1")
  .filterDate(startYear + '-01-01', endYear + '-12-31')
  .select('NDVI')
  .map(function(img){
    return img.multiply(0.0001)
      .clip(district)
      .set('system:time_start', img.get('system:time_start'));
  });

var rain = ee.ImageCollection("UCSB-CHG/CHIRPS/DAILY")
  .filterDate(startYear + '-01-01', endYear + '-12-31')
  .map(function(img){
    return img.clip(district);
  });

var temp = ee.ImageCollection("ECMWF/ERA5/MONTHLY")
  .filterDate(startYear + '-01-01', endYear + '-12-31')
  .select('mean_2m_air_temperature')
  .map(function(img){
    return img.subtract(273.15) 
      .clip(district);
  });

var winterNDVI = ndvi
  .filter(ee.Filter.calendarRange(12, 2, 'month'))
  .mean()
  .rename('Winter_NDVI');

var monsoonNDVI = ndvi
  .filter(ee.Filter.calendarRange(6, 9, 'month'))
  .mean()
  .rename('Monsoon_NDVI');

var disruption = monsoonNDVI
  .subtract(winterNDVI)
  .abs()
  .rename('Seasonal_Disruption');

Map.addLayer(
  disruption,
  {
    min: 0,
    max: 0.5,
    palette: [
      '#7f0000', 
      '#d7301f', 
      '#fc8d59', 
      '#fee08b', 
      '#1a9850'  
    ]
  },
  'Seasonal Rhythm Disruption'
);

var ndviDiff = monsoonNDVI.subtract(winterNDVI);

Map.addLayer(
  ndviDiff,
  {
    min: -0.2,
    max: 0.5,
    palette: [
      '#8c510a', 
      '#d8b365',
      '#f6e8c3',
      '#c7eae5',
      '#1b7837' 
    ]
  },
  'Monsoon – Winter NDVI'
);

var disruptionSmooth = disruption.focalMean(1, 'square', 'pixels');

Map.addLayer(
  disruptionSmooth,
  {
    min: 0,
    max: 0.5,
    palette: [
      '#7f0000','#d7301f','#fc8d59','#fee08b','#1a9850'
    ]
  },
  'Disruption (Smoothed)'
);

print('NDVI images:');
print('Rain images:');
print('Temp images:');

Export.image.toDrive({
  image: disruptionSmooth,
  description: 'Patuakhali_Seasonal_Rhythm_Disruption_2001_2024',
  folder: 'GEE_Exports',
  fileNamePrefix: 'Patuakhali_Seasonal_Disruption',
  region: district.geometry(),
  scale: 250,
  crs: 'EPSG:4326',
  maxPixels: 1e13
});

var legendTitle = ui.Label({
  value: 'Seasonal Rhythm Disruption',
  style: {
    fontWeight: 'bold',
    fontSize: '14px',
    margin: '0 0 6px 0',
    padding: '0'
  }
});

var palette = [
  '#7f0000',
  '#d7301f',
  '#fc8d59',
  '#fee08b',
  '#1a9850'  
];

var labels = [
  'Very High Disruption',
  'High Disruption',
  'Moderate Disruption',
  'Low Disruption',
  'Seasonally Stable'
];

var legendPanel = ui.Panel({
  style: {
    position: 'bottom-left',
    padding: '8px 12px',
    backgroundColor: 'rgba(255,255,255,0.9)'
  }
});

legendPanel.add(legendTitle);

for (var i = 0; i < palette.length; i++) {
  var colorBox = ui.Label({
    style: {
      backgroundColor: palette[i],
      padding: '10px',
      margin: '0 6px 4px 0'
    }
  });

  var description = ui.Label({
    value: labels[i],
    style: {
      margin: '0 0 4px 0',
      fontSize: '12px'
    }
  });

  var row = ui.Panel({
    widgets: [colorBox, description],
    layout: ui.Panel.Layout.Flow('horizontal')
  });

  legendPanel.add(row);
}

Map.add(legendPanel);