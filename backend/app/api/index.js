const { Router } = require('express')
const ChildRouter = require('./child')
const MovementRouter = require('./movements')
const DisordersRouter = require('./disorders')
const ProgramsRouter = require('./programs')
const GamesRouter = require('./games')
const GameSessionResultRouter = require('./game-session-result')

const router = new Router()
router.get('/status', (req, res) => res.status(200).json('ok'))
router.use('/child', ChildRouter)
router.use('/movements', MovementRouter)
router.use('/disorders', DisordersRouter)
router.use('/programs', ProgramsRouter)
router.use('/games', GamesRouter)
router.use('/game-session-result', GameSessionResultRouter)

module.exports = router
