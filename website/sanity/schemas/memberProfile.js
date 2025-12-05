export default {
  name: 'memberProfile',
  title: 'Member Profile',
  type: 'document',
  fields: [
    {name:'name',type:'string',title:'Full name'},
    {name:'email',type:'string',title:'Email'},
    {name:'linkedin',type:'url',title:'LinkedIn'},
    {name:'github',type:'url',title:'GitHub'},
    {name:'portfolio',type:'url',title:'Portfolio'},
    {name:'calendly',type:'url',title:'Calendly'},
    {name:'notes',type:'text',title:'Notes'}
  ]
}
