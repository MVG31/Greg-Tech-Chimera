// [customrecipe] type=Remove | out=tfmg:lead_pickaxe | in=tfmg:crafting/materials/lead_pickaxe | heat=id
ServerEvents.recipes(event => {
  event.remove({ id: 'tfmg:crafting/materials/lead_pickaxe' })
})
