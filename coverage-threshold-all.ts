import e2e from './coverage-threshold-e2e.json'
import integration from './coverage-threshold-integration.json'
import unit from './coverage-threshold-unit.json'

export default {
  branches: Math.max(e2e.branches, integration.branches, unit.branches),
  functions: Math.max(e2e.functions, integration.functions, unit.functions),
  lines: Math.max(e2e.lines, integration.lines, unit.lines),
  statements: Math.max(e2e.statements, integration.statements, unit.statements),
}
