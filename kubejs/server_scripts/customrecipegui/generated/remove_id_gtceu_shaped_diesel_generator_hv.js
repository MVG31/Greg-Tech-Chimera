// [customrecipe] type=Remove | out=gtceu:hv_combustion | in=gtceu:shaped/diesel_generator_hv | heat=id
ServerEvents.recipes(event => {
  event.remove({ id: 'gtceu:shaped/diesel_generator_hv' })
})
