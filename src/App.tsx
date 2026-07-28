import { useState } from "react";
import Select from "react-select";
import CreatableSelect from "react-select/creatable";

type Option = {
  label: string;
  value: string;
};

export default function App() {
  const options: Option[] = [
    { label: "React", value: "react" },
    { label: "Vue", value: "vue" },
    { label: "Angular", value: "angular" },
  ];

  const [selected, setSelected] = useState<Option[]>([]);

  const [tags, setTags] = useState<Option[]>([]);

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="w-80 text-center">
        <h1 className="mb-4 text-2xl font-bold">React Chip Input</h1>

        <p>Selecting from fixed choices</p>
        <Select
          isMulti
          options={options}
          value={selected}
          onChange={(newValue) => setSelected([...newValue])}
          placeholder="Select technologies..."

          unstyled
          classNames={{
            control: ({ isFocused }) =>
              `min-h-10 rounded-lg border px-3 ${
                isFocused ? "border-blue-500 ring-2 ring-blue-200" : "border-gray-300"
              }`,
            
            valueContainer: () =>
              "gap-2 py-1",

            multiValue: () =>
              "bg-blue-100 rounded-md px-2 py-1",

            multiValueLabel: () =>
              "text-sm text-blue-700",

            multiValueRemove: () =>
              "text-blue-500 hover:bg-blue-200 hover:text-blue-700 rounded",

            input: () =>
              "text-sm",

            placeholder: () =>
              "text-gray-400",

            menu: () =>
              "mt-1 rounded-lg border bg-white shadow-lg",
          }}
        />

        <p>Creating multiple tags</p>
        <CreatableSelect
          isMulti
          value={tags}
          onChange={(v) => setTags([...v])}
          placeholder="Create tags..."
          styles={{
            menu: () => ({ display: "none" }),
          }}

          unstyled
          classNames={{
            control: ({ isFocused }) =>
              `min-h-10 rounded-lg border px-3 ${
                isFocused ? "border-blue-500 ring-2 ring-blue-200" : "border-gray-300"
              }`,
            
            valueContainer: () =>
              "gap-2 py-1",

            multiValue: () =>
              "bg-blue-100 rounded-md px-2 py-1",

            multiValueLabel: () =>
              "text-sm text-blue-700",

            multiValueRemove: () =>
              "text-blue-500 hover:bg-blue-200 hover:text-blue-700 rounded",

            input: () =>
              "text-sm",

            placeholder: () =>
              "text-gray-400",

            menu: () =>
              "mt-1 rounded-lg border bg-white shadow-lg",
          }}
        />
      </div>
    </div>
  );
}