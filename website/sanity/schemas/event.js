export default {
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    {name:'title',type:'string',title:'Title'},
    {name:'slug',type:'slug',options:{source:'title'}},
    {name:'date',type:'datetime',title:'Date'},
    {name:'location',type:'string',title:'Location'},
    {name:'description',type:'text',title:'Description'},
    {name:'host',type:'reference',to:[{type:'author'}]}
  ]
}
