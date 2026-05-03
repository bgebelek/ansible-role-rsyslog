{% include 'input_modules.j2' %}

{% if lookup_table is defined %}
lookup_table(name="{{ lookup_table.name }}" file="{{ rsyslog_target_config_path }}{{ lookup_table.name }}.json")
{% endif %}

{% include 'templates.j2' %}

{% include 'rulesets.j2' %}

{% include 'inputs.j2' %}
