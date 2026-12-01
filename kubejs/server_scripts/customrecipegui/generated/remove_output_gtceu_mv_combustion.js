// [customrecipe] type=Remove | out=gtceu:mv_combustion | heat=output
ServerEvents.recipes(event => {
  event.remove({ output: 'gtceu:mv_combustion' })
})
