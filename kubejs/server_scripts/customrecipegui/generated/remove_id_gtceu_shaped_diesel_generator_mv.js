// [customrecipe] type=Remove | out=gtceu:mv_combustion | in=gtceu:shaped/diesel_generator_mv | heat=id
ServerEvents.recipes(event => {
  event.remove({ id: 'gtceu:shaped/diesel_generator_mv' })
})
