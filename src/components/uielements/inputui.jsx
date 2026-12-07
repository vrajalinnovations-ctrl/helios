import { useState } from 'react';
import { Home, Mail, Search, User } from 'lucide-react';
import Breadcrumb from '../ui/breadcrumbs';
import Button from '../ui/buttons';
import Card from '../ui/card';
import InnerCard from '../ui/innercard';
import Input from '../ui/input';

const InputUi = () => {
  const [role, setRole] = useState('admin');
  const [bio, setBio] = useState('');
  const [color, setColor] = useState('#a855f7');
  const [vol, setVol] = useState(50);

  return (
    <div className="w-full min-w-0 py-5 px-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl leading-tight font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            Inputs
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Structured form fields, inline add-ons, validation states, and range controls
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'UI elements' },
            { label: 'Inputs' },
          ]}
        />
      </div>

      {/* Main Split: Left Realistic Form Composer | Right Field Anatomy & States */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <form className="xl:col-span-7 flex" onSubmit={(e) => e.preventDefault()}>
          <Card
            variant="elevated"
            className="w-full h-full flex flex-col justify-between"
            title="Account onboarding"
            subtitle="Complete workspace profile, access credentials, and verification upload"
            footer={
              <div className="flex items-center justify-end gap-2.5 w-full">
                <Button type="reset" variant="outline" intent="neutral" size="sm">
                  Reset
                </Button>
                <Button type="submit" intent="primary" size="sm">
                  Save profile
                </Button>
              </div>
            }
          >
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Full name"
                  id="input-name"
                  name="input-name"
                  placeholder="Enter your name"
                  leadingIcon={<User size={16} strokeWidth={1.5} />}
                  required
                />
                <Input
                  label="Email"
                  id="input-email"
                  name="input-email"
                  type="email"
                  placeholder="you@company.com"
                  leadingIcon={<Mail size={16} strokeWidth={1.5} />}
                  helperText="Primary account notifications"
                />
                <Input
                  label="Phone"
                  id="input-phone"
                  name="input-phone"
                  type="tel"
                  placeholder="98765 43210"
                  addonStart="+91"
                />
                <Input label="Start date" id="input-date" name="input-date" type="date" />
                <Input
                  label="Password"
                  id="input-password"
                  name="input-password"
                  type="password"
                  placeholder="Enter password"
                />
                <Input
                  label="Role"
                  id="input-role"
                  name="input-role"
                  type="select"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  options={[
                    { label: 'Admin', value: 'admin' },
                    { label: 'Editor', value: 'editor' },
                    { label: 'Viewer', value: 'viewer' },
                  ]}
                  variant="outline"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Monthly budget"
                  id="amount"
                  name="amount"
                  type="number"
                  placeholder="0.00"
                  addonStart="$"
                  addonEnd=".00"
                  step={0.5}
                />
                <Input label="Verification document" id="input-file" name="input-file" type="file" />
              </div>

              <Input
                label="Workspace bio"
                id="input-bio"
                name="input-bio"
                type="textarea"
                placeholder="Write a short bio"
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                showCount
                maxLength={160}
              />
            </div>
          </Card>
        </form>

        <div className="xl:col-span-5 flex flex-col gap-4">
          <Card variant="ambient" title="Validation & availability" subtitle="Inline status feedback and lock states">
            <div className="space-y-4">
              <Input
                label="Error state"
                id="input-error"
                name="input-error"
                placeholder="Invalid value"
                error="This field is required"
              />
              <Input
                label="Verified state"
                id="input-success"
                name="input-success"
                placeholder="Verified value"
                success
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input id="input-disabled" name="input-disabled" label="Disabled" placeholder="Disabled field" disabled />
                <Input id="input-readonly" name="input-readonly" label="Read-only" defaultValue="Read-only value" readOnly />
              </div>
            </div>
          </Card>

          <Card className="flex-1" title="Search & native controls" subtitle="Clearable search, color swatch, and threshold range">
            <div className="space-y-4">
              <Input
                label="Quick filter"
                id="search-ic"
                name="search-ic"
                type="search"
                placeholder="Search workspace"
                trailingIcon={<Search size={16} strokeWidth={1.5} />}
                clearable
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <Input
                  id="favColor"
                  name="favColor"
                  type="color"
                  label="Accent color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                />
                <InnerCard variant="flat" padding="p-3.5" className="space-y-1.5">
                  <Input
                    id="vol"
                    name="vol"
                    type="range"
                    label="Allocation cap"
                    inputClassName="w-full"
                    value={vol}
                    onChange={(e) => setVol(e.target.value)}
                    min={0}
                    max={100}
                  />
                  <div className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                    Value: {vol}%
                  </div>
                </InnerCard>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom Surface & Sizing Strip */}
      <Card variant="subtle" title="Variants, sizes, and accent rings" subtitle="Alternative field treatments and density scales">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Input label="Soft surface" id="input-soft" name="input-soft" placeholder="Soft background" variant="soft" />
          <Input label="Underline" id="input-underline" name="input-underline" placeholder="Underline style" variant="underline" />
          <Input label="Ghost" id="input-ghost" name="input-ghost" placeholder="Borderless ghost" variant="ghost" />
          <Input label="Primary soft" id="input-primary-soft" name="input-primary-soft" placeholder="Primary tint" color="primary" variant="soft" />
          <Input label="Compact (sm)" id="input-sm" name="input-sm" placeholder="Small height" size="sm" />
          <Input label="Spacious (lg)" id="input-lg" name="input-lg" placeholder="Large height" size="lg" />
          <Input label="Emerald ring" id="input-emerald" name="input-emerald" placeholder="Emerald accent" color="emerald" />
          <Input label="Rose ring" id="input-rose" name="input-rose" placeholder="Rose accent" color="rose" />
        </div>
      </Card>
    </div>
  );
};

export default InputUi;
