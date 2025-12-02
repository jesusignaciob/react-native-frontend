import { User } from '@core/entities/User';

export interface UserApiResponse {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  created_at: string;
  updated_at: string;
}

export class UserMapper {
  static toDomain(apiUser: UserApiResponse): User {
    return {
      id: apiUser.id,
      email: apiUser.email,
      name: apiUser.name,
      avatar: apiUser.avatar,
      createdAt: new Date(apiUser.created_at),
      updatedAt: new Date(apiUser.updated_at),
    };
  }

  static toDomainList(apiUsers: UserApiResponse[]): User[] {
    return apiUsers.map((user) => this.toDomain(user));
  }
}

