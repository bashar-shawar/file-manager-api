import express from 'express'
import * as foldersController from '../controllers/folders.controller.js'

const router = express.Router()

router.post('/', foldersController.createFolder)
router.get('/:foldername', foldersController.getFolderContent)
router.delete('/:foldername', foldersController.deleteFolder)

export default router
