// Everything about one particular family lives in this file and in data.json.
// index.html and the w####.json maps work for any family and should not need editing.
// This file holds a made-up sample family. Replace every value with your own.
const FAMILY={
  title:"Rowan family atlas",

  // The people every line leads down to. They are drawn as one dot.
  // names: shown in the page heading. label: shown on the globe and in search.
  // rootLabel: how the page refers to them in sentences ("3 generations down to the kids").
  // For a single person use names:["Daniel"], label:"Daniel", rootLabel:"Daniel".
  kids:{names:["Ada","Ben"],label:"Ada and Ben",born:2015,la:39.74,lo:-104.99,place:"Denver, Colorado",country:"United States"},
  rootLabel:"the kids",

  // First year on the slider, the year Play starts from, and the jump buttons under the slider.
  // The border maps start in 1100.
  startYear:1850,
  playFrom:1860,
  jumps:[1860,1900,1920,1950,1980],

  // The four grandparents, in this order: father's father, father's mother, mother's father, mother's mother.
  // f and by must match that person's name and birth year in data.json exactly.
  // k is the key of their bar chart in "heritage" below. Leave yrs empty for a living person.
  grandparents:[
    {k:"peter",n:"Peter Rowan",f:"Peter Rowan",by:1955,short:"Peter",lines:"Rowan and Doyle families",yrs:"",c:"#d1603d"},
    {k:"karen",n:"Karen Lindqvist",f:"Karen Lindqvist",by:1957,short:"Karen",lines:"Lindqvist and Hansen families",yrs:"",c:"#8f3fb0"},
    {k:"marco",n:"Marco Marini",f:"Marco Marini",by:1954,short:"Marco",lines:"Marini and Bianchi families",yrs:"",c:"#2f7fd1"},
    {k:"helen",n:"Helen Nowak",f:"Helen Nowak",by:1958,short:"Helen",lines:"Nowak and Schmidt families",yrs:"",c:"#3f9d4f"}],

  // Exactly eight branches, two per grandparent in the order above: that grandparent's father's line, then mother's line.
  // The branch number (0 to 7) is field 10 of each row in data.json.
  branches:[
    {n:"Rowan",who:"Thomas Rowan's line",c:"#d1603d"},
    {n:"Doyle",who:"Margaret Doyle's line",c:"#e0a526"},
    {n:"Lindqvist",who:"Erik Lindqvist's line",c:"#8f3fb0"},
    {n:"Hansen",who:"Ingrid Hansen's line",c:"#d9539a"},
    {n:"Marini",who:"Giuseppe Marini's line",c:"#2f7fd1"},
    {n:"Bianchi",who:"Rosa Bianchi's line",c:"#23a6b8"},
    {n:"Nowak",who:"Stefan Nowak's line",c:"#3f9d4f"},
    {n:"Schmidt",who:"Anna Schmidt's line",c:"#8aa62b"}],

  // Heritage bar charts. "kids" is required, and so is one entry for each grandparent key.
  // Each list is [label, percent], largest first.
  heritageTabs:[["kids","The kids"],["daniel","Daniel"],["sofia","Sofia"],["peter","Peter"],["karen","Karen"],["marco","Marco"],["helen","Helen"]],
  heritage:{
    kids:[["Italian",25],["Irish",18.75],["Swedish",12.5],["Norwegian",12.5],["Polish",12.5],["German",12.5],["English",6.25]],
    daniel:[["Irish",37.5],["Swedish",25],["Norwegian",25],["English",12.5]],
    sofia:[["Italian",50],["Polish",25],["German",25]],
    peter:[["Irish",75],["English",25]],
    karen:[["Swedish",50],["Norwegian",50]],
    marco:[["Italian",100]],
    helen:[["Polish",50],["German",50]]},

  // Stories, shown as diamonds on the globe and as a list.
  // y year, b branch number (-1 for none), t title, x text, la/lo where the diamond sits, p place name.
  // w: the exact name of a person in data.json; clicking the story traces that person's line.
  // wy: that person's birth year, needed only when two people share the name.
  // d: 1 doubtful, 2 unproven, 3 from family papers and not in the tree. Leave out when the story is sound.
  stories:[
    {y:1915,b:2,t:"Karl Lindqvist leaves Gothenburg",x:"He sails for America at 19 and settles in Minneapolis.",la:44.98,lo:-93.27,p:"Minneapolis, Minnesota",w:"Karl Lindqvist"},
    {y:1920,b:0,t:"Patrick Rowan reaches Duluth",x:"Born in Cork in 1895. He works on the ore docks.",la:46.79,lo:-92.10,p:"Duluth, Minnesota",w:"Patrick Rowan"},
    {y:1921,b:6,t:"The Nowaks come from Kraków",x:"Jan arrives in Milwaukee in 1921 and Zofia follows two years later.",la:43.04,lo:-87.91,p:"Milwaukee, Wisconsin",w:"Jan Nowak"},
    {y:1948,b:4,t:"Giuseppe Marini arrives in Chicago",x:"He leaves Naples after the war. Family papers say he came with one suitcase.",la:41.88,lo:-87.63,p:"Chicago, Illinois",w:"Giuseppe Marini",d:2},
    {y:1950,b:3,t:"Ingrid Hansen crosses from Bergen",x:"The last of the family to be born in Europe.",la:60.39,lo:5.32,p:"Bergen, Norway",w:"Ingrid Hansen"},
    {y:2015,b:-1,t:"Ada and Ben",x:"Every line on this globe ends with them.",la:39.74,lo:-104.99,p:"Denver, Colorado"}],

  // Famous events. h must match a label in the history list exactly (see "history" below or the default list in index.html).
  // who: [person, note, status]. Person is a FamilySearch ID in quotes ("LH12-ABC") or a row number in data.json, counting from 0.
  // status: "r" confirmed in outside records, "d" disputed, "" from the family tree only.
  // Never list living people here.
  events:[
    {h:"First World War",t:"The First World War",y0:1914,y1:1918,y:1918,la:53.5,lo:-2.2,x:"One ancestor served.",who:[[17,"British Army, 1916 to 1918",""]]},
    {h:"Second World War",t:"The Second World War",y0:1939,y1:1945,y:1943,la:44.0,lo:-90.0,x:"Two great-grandfathers served.",who:[[3,"U.S. Navy",""],[5,"U.S. Army","r"]]}],

  // Optional. History labels shown under the year: [first year, last year, label]. Delete this line to use the default list,
  // which covers Europe and North America.
  // history:[[1914,1918,"First World War"],[1939,1945,"Second World War"]],

  // Two notes at the bottom of the side panel.
  note:"A sample family, made up to show how the atlas works. Replace it with your own.",
  contact:"See something wrong? Tell the person who shared this with you."
};
