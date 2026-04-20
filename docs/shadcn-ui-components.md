# shadcn/ui Component Guide

## Overview

All UI elements in this application use **shadcn/ui** components. Custom component development is prohibited—leverage shadcn/ui's component library exclusively.

## Core Rule

**NO custom UI components** — Every UI element must be built using shadcn/ui components.

## Using shadcn/ui Components

### Installation

Install shadcn/ui components using the CLI:

```bash
npx shadcn-ui@latest add <component-name>
```

Example:
```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add form
npx shadcn-ui@latest add input
```

### Commonly Used Components

- **Button** - `<Button />` - Primary call-to-action and interactive elements
- **Input** - `<Input />` - Text input fields
- **Form** - `<Form />`, `<FormField />` - Form handling with React Hook Form integration
- **Card** - `<Card />`, `<CardHeader />`, `<CardContent />` - Content containers
- **Dialog** - `<Dialog />`, `<DialogContent />`, `<DialogTrigger />` - Modal dialogs
- **Label** - `<Label />` - Form label text
- **Select** - `<Select />`, `<SelectContent />`, `<SelectItem />` - Dropdown selection
- **Checkbox** - `<Checkbox />` - Boolean input
- **Radio Group** - `<RadioGroup />`, `<RadioGroupItem />` - Single selection from options
- **Table** - `<Table />`, `<TableHeader />`, `<TableBody />` - Data tables
- **Alert** - `<Alert />`, `<AlertTitle />`, `<AlertDescription />` - Alert messages
- **Toast** - `useToast()` - Notification messages
- **Dropdown Menu** - `<DropdownMenu />` - Context menus
- **Navigation Menu** - `<NavigationMenu />` - Primary navigation

### Component Structure

Import shadcn/ui components from `@/components/ui`:

```typescript
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
```

### Example Usage

**Simple Button**:
```typescript
import { Button } from '@/components/ui/button';

export function MyComponent() {
  return <Button>Click me</Button>;
}
```

**Form with Input**:
```typescript
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function LoginForm() {
  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="name@example.com" />
      </div>
      <Button type="submit">Sign In</Button>
    </div>
  );
}
```

**Card Container**:
```typescript
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function InfoCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Card</CardTitle>
        <CardDescription>This is a description</CardDescription>
      </CardHeader>
      <CardContent>
        {/* Content here */}
      </CardContent>
    </Card>
  );
}
```

## Styling with Tailwind CSS

shadcn/ui components are built on Tailwind CSS. Customize appearance using Tailwind classes:

```typescript
<Button 
  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2"
>
  Custom Styled Button
</Button>
```

## TypeScript Support

All shadcn/ui components are fully typed. Leverage TypeScript for component props:

```typescript
import { Button, ButtonProps } from '@/components/ui/button';

interface MyButtonProps extends ButtonProps {
  label: string;
}

export function MyButton({ label, ...props }: MyButtonProps) {
  return <Button {...props}>{label}</Button>;
}
```

## Before Creating a New Component

Ask yourself: **Does shadcn/ui already have this component?**

1. Check the [shadcn/ui component library](https://ui.shadcn.com/)
2. Search for variations using existing components
3. Only if no suitable component exists, compose multiple shadcn/ui components

**Example of composition instead of custom component**:
```typescript
// ❌ DON'T: Create a custom card
export function CustomCard() { ... }

// ✅ DO: Compose existing shadcn/ui components
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export function MyCard() {
  return (
    <Card>
      <CardHeader>...</CardHeader>
      <CardContent>...</CardContent>
    </Card>
  );
}
```

## Component Installation Checklist

When using a new shadcn/ui component:

- [ ] Run `npx shadcn-ui@latest add <component-name>`
- [ ] Verify component file appears in `components/ui/`
- [ ] Test component in development
- [ ] Check TypeScript types are properly imported
- [ ] Ensure Tailwind classes are applied correctly

## Resources

- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Component Library](https://ui.shadcn.com/docs/components/accordion)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
