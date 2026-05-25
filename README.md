Rsyslog
=======

This role allows you to create and manage custom [Rsyslog Log or Message Pipelines](https://docs.rsyslog.com/doc//concepts/log_pipeline/index.html).

Requirements
------------

Rsyslog must be installed on the managed nodes that the tasks in this role will be executed on. This software is typically included by default on most Linux distributions.

Role Variables
--------------

`defaults/main.yml`

| Variable | Description |
|---|---|
| `rsyslog_target_config_path` | Specifies the directory where configurations created and managed by this role are stored. Configurations are placed in `/etc/rsyslog.d/` to [avoid interacting with the distribution's default configuration](https://docs.rsyslog.com/doc//getting_started/beginner_tutorials/03-default-config.html#safe-way-to-add-your-rules) `/etc/rsyslog.conf`. |
| `rsyslog_target_snippets_path` | Specifies the directory where snippet configuration files are stored on managed nodes. Snippets are located in `/etc/rsyslog.d/snippets/` and contain RainerScript rule logic used by ruleset objects. |

`vars/main.yml`

| Variable | Description |
|---|---|
| `rsyslog_controller_snippets_path` | Specifies the directory on the control node that contains Jinja templates used for deploying snippets to managed nodes. Snippets should be created in this directory to be referenced by Ansible project directories. |

Required Variables
------------------

These variables can be configured in `group_vars`, `host_vars`, or inventory files depending on the desired precedence.

| Variable | Description |
|---|---|
| `rsyslog_config_file` | Names the configuration file created in `/etc/rsyslog.d/`. This file contains inputs, rulesets, actions, and related configuration. |
| `input_modules` | Defines [input modules](https://docs.rsyslog.com/doc//configuration/modules/idx_input.html) referenced by `input()` objects. Parameters for input modules are supported. |
| `templates` | Defines [templates](https://docs.rsyslog.com/doc//configuration/templates.html) used to control interaction with Syslog message properties. All template types are supported. |
| `actions` | Defines [action objects](https://docs.rsyslog.com/doc//configuration/actions.html) used by snippets in `templates/snippets`. |
| `rulesets` | References snippets that contain the body of [ruleset objects](https://docs.rsyslog.com/doc/concepts/multi_ruleset.html#what-is-a-ruleset). |
| `inputs` | Defines [input objects](https://docs.rsyslog.com/doc/configuration/input.html). Parameters for input objects are supported. |

Optional Variables
------------------

These variables are similar to required variables in placement but are not mandatory.

| Variable | Description |
|---|---|
| `lookup_table` | Creates a [Lookup Table](https://docs.rsyslog.com/doc//configuration/lookup_tables.html). All types can be used. |

Dependencies
------------

This role has no dependencies on other roles in Ansible Galaxy.

Example Playbook
----------------

```yaml
---

- name: Configure Rsyslog
  hosts: linux_servers
  roles:
    - bgebelek.rsyslog
```

Example Variables
-----------------

```yaml
---

rsyslog_config_file: 01-test

input_modules:
  imudp: null
  imtcp: null

lookup_table:
  name: ip_addr-to-action
  nomatch: unknown
  type: string
  table:
    a:
      - 192.168.2.11
      - 192.168.2.12
    b:
      - 192.168.2.13
      - 192.168.2.14

templates:
  raw_message:
    type: list
    statements:
      - property:
          name: rawmsg

actions:
  forward_datagrams_to_self:
    type: omfwd
    target: 127.0.0.1
    port: 514
    protocol: udp
    template: raw_message
  forward_segments_to_self:
    type: omfwd
    target: 127.0.0.1
    port: 514
    protocol: tcp
    template: raw_message

rulesets:
  forwardEvents:
    - linux_servers_omfwd_actions

inputs:
  - type: imudp
    port: 8080
    address: "*"
    ruleset: forwardEvents
  - type: imtcp
    port: 8080
    address: "*"
    ruleset: forwardEvents
```

Example Snippet
-------

```
{% from 'actions.j2' import construct_action_object %}

set $.match = lookup("ip_addr-to-action", $fromhost-ip);

if ($.match == "a") then {
  {{ construct_action_object( 'forward_datagrams_to_self', actions.forward_datagrams_to_self ) }}
}
else if ($.match == "b") then {
  {{ construct_action_object( 'forward_segments_to_self', actions.forward_segments_to_self ) }}
}
```

License
-------

GPL-3.0-only

Author Information
------------------

Please open issues in the remote repository https://github.com/bgebelek/ansible-role-rsyslog/issues for any problems encountered while using this role.

