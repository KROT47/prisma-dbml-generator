import { DMMF } from '@prisma/generator-helper';
import { DBMLKeywords } from '../keywords';
import { getManyToManyRelations } from './many-to-many-tables';

const groupTag = /^\s*@group(?:\s+(.*))?$/;

export function generateTableGroups(
  models: DMMF.Model[],
  allowManyToMany: boolean = true,
  mapToDbSchema: boolean = false,
): string[] {
  const groups = new Map<string, string[]>();
  const groupByModel = new Map<string, string>();

  models.forEach((model) => {
    const group = getGroupName(model);
    if (group === undefined) {
      return;
    }
    const tableName = (mapToDbSchema && model.dbName) || model.name;
    groupByModel.set(model.name, group);
    groups.set(group, [...(groups.get(group) ?? []), tableName]);
  });

  if (allowManyToMany) {
    getManyToManyRelations(models).forEach(([first, second]) => {
      const group = groupByModel.get(first.type);
      if (group !== undefined && group === groupByModel.get(second.type)) {
        groups.get(group)!.push(first.relationName!);
      }
    });
  }

  return Array.from(groups, ([name, tables]) => {
    const members = tables.map((table) => `  ${table}`).join('\n');
    return `${DBMLKeywords.TableGroup} ${quoteName(name)} {\n${members}\n}`;
  });
}

const getGroupName = (model: DMMF.Model): string | undefined => {
  const names = new Set<string>();

  (model.documentation ?? '').split('\n').forEach((line) => {
    const match = line.match(groupTag);
    if (!match) {
      return;
    }
    const name = match[1]?.trim();
    if (!name) {
      throw new Error(`Model "${model.name}" has a @group tag without a name`);
    }
    names.add(name);
  });

  if (names.size > 1) {
    const list = Array.from(names, (name) => `"${name}"`).join(', ');
    throw new Error(`Model "${model.name}" has more than one @group: ${list}`);
  }

  return names.values().next().value;
};

const quoteName = (name: string): string =>
  /^\w+$/.test(name) ? name : `"${name.replace(/"/g, '\\"')}"`;
