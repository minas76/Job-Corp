export default {
  name: 'resource',
  title: 'Resource',
  type: 'document',
  fields: [
    {name:'title',type:'string',title:'Title'},
    {name:'slug',type:'slug',options:{source:'title'}},
    {name:'author',type:'reference',to:[{type:'author'}]},
    {name:'content',type:'text',title:'Content'},
    {name:'publishedAt',type:'datetime',title:'Published at'}
  ]
}
