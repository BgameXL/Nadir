ForgeEvents.onEvent('net.minecraftforge.event.level.BlockEvent$PortalSpawnEvent', event => {
    event.setCanceled(true)

})

WorldgenEvents.remove(event => {
    event.removeAllFeatures('#minecraft:is_overworld', 'vegetal_decoration')
})
