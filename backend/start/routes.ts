/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
*/

import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'
import User from '#models/user'
import Person from '#models/person'

/*
|--------------------------------------------------------------------------
| BASIC
|--------------------------------------------------------------------------
*/

router.get('/', async () => {
  return { hello: 'world' }
})

/*
|--------------------------------------------------------------------------
| USERS (debug / désactivé)
|--------------------------------------------------------------------------
*/

// router.get('/users', async () => {
//   return await User.all()
// })

// router.post('/users', async ({ request }) => {
//   const data = request.only(['full_name', 'email', 'password', 'role'])
//   return await User.create(data)
// })

/*
|--------------------------------------------------------------------------
| LOGIN
|--------------------------------------------------------------------------
*/

router.post('/login', async ({ request }) => {
  const { email, password } = request.only(['email', 'password'])

  const user = await User.verifyCredentials(email, password)
  const token = await User.accessTokens.create(user)

  return {
    token: token.value!.release(),
    user,
  }
})

/*
|--------------------------------------------------------------------------
| PEOPLE (public read)
|--------------------------------------------------------------------------
*/

router.get('/people', async () => {
  return await Person.all()
})

router.get('/people/:id', async ({ params }) => {
  return await Person.findOrFail(params.id)
})

/*
|--------------------------------------------------------------------------
| PEOPLE (admin only)
|--------------------------------------------------------------------------
*/

router
  .group(() => {
    router.post('/people', async ({ request, auth, response }) => {
      if (auth.user!.role !== 'admin') {
        return response.forbidden({ message: 'Accès interdit' })
      }

      const data = request.only([
        'first_name',
        'last_name',
        'email',
        'role',
        'class_name',
        'photo',
      ])

      return await Person.create(data)
    })

    router.put('/people/:id', async ({ params, request, auth, response }) => {
      if (auth.user!.role !== 'admin') {
        return response.forbidden({ message: 'Accès interdit' })
      }

      const person = await Person.findOrFail(params.id)

      const data = request.only([
        'first_name',
        'last_name',
        'email',
        'role',
        'class_name',
        'photo',
      ])

      person.merge(data)
      await person.save()

      return person
    })

    router.delete('/people/:id', async ({ params, auth, response }) => {
      if (auth.user!.role !== 'admin') {
        return response.forbidden({ message: 'Accès interdit' })
      }

      const person = await Person.findOrFail(params.id)
      await person.delete()

      return response.noContent()
    })

    router.post('/people/:id/photo', async ({ params, request, auth, response }) => {
      if (auth.user!.role !== 'admin') {
        return response.forbidden({ message: 'Accès interdit' })
      }

      const person = await Person.findOrFail(params.id)

      const photo = request.file('photo', {
        size: '2mb',
        extnames: ['jpg', 'jpeg', 'png', 'webp'],
      })

      if (!photo) {
        return response.badRequest({ message: 'Aucune photo envoyée' })
      }

      const fileName = `${Date.now()}-${photo.clientName}`

      await photo.move('public/uploads/photos', {
        name: fileName,
      })

      person.photo = `/uploads/photos/${fileName}`
      await person.save()

      return person
    })
  })
  .use(middleware.auth())
