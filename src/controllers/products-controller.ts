import { Request, Response } from 'express'
import { z } from 'zod'

class ProductsController {
  /**
   *  index  - GET para listar váriso registros.
   *  show   - GET para exibir um registro específico.
   *  create - POST para criar um registro.
   *  update - PUT para atualizar um registro.
   *  remove - DELETE para deletar um registro.
   */

  index(request: Request, response: Response) {
    const { page, limit } = request.query

    response.send(`Página ${page} de ${limit}`)
  }

  create(request: Request, response: Response) {
    const bodySchema = z.object({
      name: z
        .string({ required_error: 'O nome é obrigatório!' })
        .trim()
        .min(6, { message: 'O nome precisa ter ao menos 6 caracteres.' }),
      price: z
        .number({ required_error: 'O preço é obrigatório!' })
        .positive({ message: 'O valor do campo preço precisa ser positivo!' }),
    })

    const { name, price } = bodySchema.parse(request.body)

    response.status(201).json({ name, price, user_id: request.user_id })
  }
}

export { ProductsController }
