import express from 'express'
import * as filesController from '../controllers/files.controller.js'

const router = express.Router()

router.post('/', filesController.createFile)
router.get('/:filename', filesController.getFileContent)
router.delete('/:filename', filesController.deleteFile)
router.get('/', filesController.searchFilesByName)

export default router
