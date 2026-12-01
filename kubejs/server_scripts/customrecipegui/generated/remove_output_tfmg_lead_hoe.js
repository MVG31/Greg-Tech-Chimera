// [customrecipe] type=Remove | out=tfmg:lead_hoe | heat=output
ServerEvents.recipes(event => {
  event.remove({ output: 'tfmg:lead_hoe' })
})
