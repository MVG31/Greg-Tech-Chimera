// [customrecipe] type=Remove | out=gtceu:lv_combustion | in=gtceu:shaped/diesel_generator_lv | heat=id
ServerEvents.recipes(event => {
  event.remove({ id: 'gtceu:shaped/diesel_generator_lv' })
})
