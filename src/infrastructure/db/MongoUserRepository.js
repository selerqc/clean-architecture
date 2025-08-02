import { IUserRepository } from '../../domain/repositories/IUserRepository.js';
import { UserModel } from './models/UserModel.js';

export class MongoUserRepository extends IUserRepository {
  async create(data) {
    const doc = await UserModel.create(data);
    return doc.toObject();
  }

  async findByEmail(email) {
    return await UserModel.findOne({ email }).lean();
  }
}
