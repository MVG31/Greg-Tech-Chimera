ServerEvents.recipes(event => {
  event.custom({
    type: 'ae2:transform',
    ingredients: [
      { item: 'minecraft:dirt' }
    ],
    result: {
      id: 'minecraft:mud',
      count: 1
    }
  }).id('kubejs:ae2/transform/dirt_to_mud')

  
})
