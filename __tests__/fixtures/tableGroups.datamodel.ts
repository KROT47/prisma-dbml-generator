export const datamodelTableGroups = /* Prisma */ `
  /// Operations log
  /// @group history
  model Operation {
    id Int @id
  }
  /// @group Flow runs
  model Run {
    id Int @id
  }
  /// @group history
  model UndoCursor {
    id Int @id
  }
  /// No group here
  model Account {
    id Int @id
  }
  enum Role {
    ADMIN
  }
`;

export const datamodelAnnotations = /* Prisma */ `
  /// First line
  /// @check(sql\`"id" > 0\`)
  /// @.where(sql\`"id" > 0\`)
  /// Mail a@b.com, see @group docs
  model Place {
    id Int @id
    /// @type(imports.point)
    /// @.generatedAlwaysAs(sql\`POINT(1, 2)::geometry\`)
    point String
    /// Where it is
    ///   @tsType(Point)
    location String
    /// @FieldType({ name: 'X' })
    other String
  }
`;

export const datamodelTableGroupsConflict = /* Prisma */ `
  /// @group history
  /// @group runs
  model Operation {
    id Int @id
  }
`;

export const datamodelTableGroupsNoName = /* Prisma */ `
  /// @group
  model Operation {
    id Int @id
  }
`;

export const datamodelTableGroupsManyToMany = /* Prisma */ `
  /// @group blog
  model Post {
    id Int @id
    categories Category[]
    authors Author[]
  }
  /// @group blog
  model Category {
    id Int @id
    posts Post[]
  }
  /// @group people
  model Author {
    id Int @id
    posts Post[]
  }
`;

export const datamodelTableGroupsMapped = /* Prisma */ `
  /// @group history
  model Operation {
    id Int @id
    @@map("operations")
  }
`;

export const datamodelMultiLineFieldNote = /* Prisma */ `
  model User {
    id Int @id
    /// User's role
    /// @type(imports.role)
    /// set by an admin
    role String
  }
`;

export const datamodelTsType = /* Prisma */ `
  model Place {
    id Int @id
    /// Coordinates of the entrance
    /// @type(imports.point)
    /// @tsType(PrismaTypes.Coordinates)
    entrance String
    /// @type(imports.point)
    /// @tsType(PrismaTypes.Coordinates)
    exit String
    /// The owner's pin
    /// @tsType(Pin)
    /// set by hand
    pin String
  }
`;
