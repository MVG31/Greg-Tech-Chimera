// [customrecipe] type=Remove | out=tfmg:lead_ingot | heat=output
ServerEvents.recipes(event => {
  event.remove({ output: 'tfmg:lead_ingot' })
})
