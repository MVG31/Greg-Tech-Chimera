ServerEvents.recipes(event => {
  event.remove({ mod: 'rubberworks' })
  

  // 2. Rubberworks: GregTech Rubber Log + Leaves -> Resin (Sapping)
  event.custom({
    type: 'rubberworks:sapping',
    ingredients: [
      { item: 'gtceu:rubber_log' },
      { item: 'gtceu:rubber_leaves' }
    ],
    results: [
      { 
        amount: 200, 
        id: 'rubberworks:resin' 
      }
    ]
  })

event.custom({
    type: 'rubberworks:compressing',
    heat_requirement: 'heated', 
    ingredients: [
      {
        type: 'neoforge:single',
        amount: 500,
        fluid: 'rubberworks:resin'
      }
    ],
    results: [
      { 
        id: 'gtceu:raw_rubber_dust',
        count: 3
      }
    ]
  })

})