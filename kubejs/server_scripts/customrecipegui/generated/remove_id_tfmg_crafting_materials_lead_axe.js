// [customrecipe] type=Remove | out=tfmg:lead_axe | in=tfmg:crafting/materials/lead_axe | heat=id
ServerEvents.recipes(event => {
  event.remove({ id: 'tfmg:crafting/materials/lead_axe' })
})
