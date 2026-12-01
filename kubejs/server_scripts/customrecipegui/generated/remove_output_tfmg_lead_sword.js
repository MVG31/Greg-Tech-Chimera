// [customrecipe] type=Remove | out=tfmg:lead_sword | heat=output
ServerEvents.recipes(event => {
  event.remove({ output: 'tfmg:lead_sword' })
})
