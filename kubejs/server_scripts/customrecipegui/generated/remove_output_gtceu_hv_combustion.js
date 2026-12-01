// [customrecipe] type=Remove | out=gtceu:hv_combustion | heat=output
ServerEvents.recipes(event => {
  event.remove({ output: 'gtceu:hv_combustion' })
})
