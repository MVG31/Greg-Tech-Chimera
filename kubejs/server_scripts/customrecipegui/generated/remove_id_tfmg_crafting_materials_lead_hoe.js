// [customrecipe] type=Remove | out=tfmg:lead_hoe | in=tfmg:crafting/materials/lead_hoe | heat=id
ServerEvents.recipes(event => {
  event.remove({ id: 'tfmg:crafting/materials/lead_hoe' })
})
