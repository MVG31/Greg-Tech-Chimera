// [customrecipe] type=Remove | out=tfmg:lead_shovel | in=tfmg:crafting/materials/lead_shovel | heat=id
ServerEvents.recipes(event => {
  event.remove({ id: 'tfmg:crafting/materials/lead_shovel' })
})
