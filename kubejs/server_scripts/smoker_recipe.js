ServerEvents.recipes(event => {
  event.remove({ id: 'minecraft:smoker' })
  event.shaped(
    'minecraft:smoker',
    [
      ' L ',
      'LCL',
      ' L '
    ],
    {
      L: '#minecraft:logs',
      C: 'minecraft:cobblestone'
    }
  )
})
