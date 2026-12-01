// [customrecipe] type=Remove | out=tfmg:lead_sword | in=tfmg:crafting/materials/lead_sword | heat=id
ServerEvents.recipes(event => {
  event.remove({ id: 'tfmg:crafting/materials/lead_sword' })
})
