import Section from '../ui/Section';
import { Heading } from '../ui/Heading';
import { Text } from '../ui/Text';
import ZambalesMap from '../map/ZambalesMap';

export default function BarangayMapSection() {
  return (
    <Section>
      <span className="bb-kicker">Explore the Map of Zambales</span>
      <Heading level={2} className="mt-3">
        Find your Municipality
      </Heading>
      <Text className="mb-8 max-w-2xl text-gray-600">
        Tap or search any Municipality of Zambales to see its population and
        demographics and find Botolan among its 13 towns.
      </Text>
      <ZambalesMap />
    </Section>
  );
}
