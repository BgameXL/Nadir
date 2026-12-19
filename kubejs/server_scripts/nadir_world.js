const $Mob = Java.loadClass('net.minecraft.world.entity.Mob')

const WORLD_RULES = [
    'doMobSpawning',
    'doPatrolSpawning',
    'doTraderSpawning',
    'doInsomnia',
    'doWardenSpawning'
]

ServerEvents.loaded(event => {
    WORLD_RULES.forEach(rule => {
        event.server.runCommandSilent(`gamerule ${rule} false`)
    })
})

EntityEvents.spawned(event => {
    if (event.entity instanceof $Mob) {
        event.cancel()
    }
})