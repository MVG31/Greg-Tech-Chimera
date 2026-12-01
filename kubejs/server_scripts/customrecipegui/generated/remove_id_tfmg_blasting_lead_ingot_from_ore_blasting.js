// [customrecipe] type=Remove | out=tfmg:lead_ingot | in=tfmg:blasting/lead_ingot_from_ore_blasting | heat=id
ServerEvents.recipes(event => {
  event.remove({ id: 'tfmg:blasting/lead_ingot_from_ore_blasting' })
})
