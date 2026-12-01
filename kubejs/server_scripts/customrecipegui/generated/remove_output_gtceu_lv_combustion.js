// [customrecipe] type=Remove | out=gtceu:lv_combustion | heat=output
ServerEvents.recipes(event => {
  event.remove({ output: 'gtceu:lv_combustion' })
})
