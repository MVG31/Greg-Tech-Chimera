// [customrecipe] type=Remove | out=tfmg:lead_ingot | in=tfmg:smelting/lead_ingot_from_raw_blasting | heat=id
ServerEvents.recipes(event => {
  event.remove({ id: 'tfmg:smelting/lead_ingot_from_raw_blasting' })
})
